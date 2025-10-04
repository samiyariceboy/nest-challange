import { CallHandler, ExecutionContext, Injectable, NestInterceptor, SetMetadata } from "@nestjs/common";
import { circuitBreaker, ConsecutiveBreaker, handleAll, retry, wrap } from "cockatiel";
import { from, lastValueFrom, Observable } from "rxjs";
import { Reflector } from '@nestjs/core';

// decorator
export const Resilient = (options?: { retries?: number; circuitBreaker?: boolean }) =>
  SetMetadata('resilient', options);

// interceptor
@Injectable()
export class ResilienceInterceptor implements NestInterceptor {
  public constructor(private readonly reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const handler = context.getHandler();
    const resilientOptions = this.reflector.get('resilient', handler);

    if (!resilientOptions) {
      return next.handle();
    }

    const retryPolicy = retry(handleAll, { maxAttempts: resilientOptions.retries ?? 3 });

    let policy = retryPolicy;

    if (resilientOptions.circuitBreaker) {
      const circuitBreakerPolicy = circuitBreaker(handleAll, {
        halfOpenAfter: 10_000,
        breaker: new ConsecutiveBreaker(2),
      });

      circuitBreakerPolicy.onBreak(() => {
        console.warn(" مدار باز شد: سرویس موقتاً قطع است.");
      });

      circuitBreakerPolicy.onReset(() => {
        console.log("مدار ریست شد: سرویس دوباره در دسترس است.");
      });

      circuitBreakerPolicy.onHalfOpen(() => {
        console.log("مدار نیمه‌باز: تست یک درخواست برای بررسی سلامت سرویس.");
      });

    const combinedPolicy = wrap(retryPolicy, circuitBreakerPolicy);
    }

    console.log("Interceptor triggered with resilience policy");

    return from(policy.execute(() => lastValueFrom(next.handle())));
  }
}