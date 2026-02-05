// 503
'use client'
import style from './style.module.scss';

export default function ServiceUnavailable() {
  return (
    <div className={style.serviceUnavailableConatiner}>
      <h1>🚧 503 - Service Temporarily Unavailable</h1>
      <p>
        We&apos;re currently performing maintenance or experiencing temporary issues.
      </p>
      <p>
        Please try again in a little while. Thank you for your patience!
      </p>
      <button onClick={() => window && window.location.reload()} className="cursor-pointer text-blue-700">🔄 Try Again</button>
    </div>
  );
}
