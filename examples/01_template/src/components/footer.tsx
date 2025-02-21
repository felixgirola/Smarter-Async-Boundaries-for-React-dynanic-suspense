import { Suspense } from "react";

async function SlowComponent() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return <div>Slow Component</div>;
}

export const Footer = async () => {
  return (
    <footer className="p-6 lg:fixed lg:bottom-0 lg:left-0">
      <Suspense fallback={<div>Loading...</div>}>
        <SlowComponent />
      </Suspense>
      <div>
        visit{' '}
        <a
          href="https://waku.gg/"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block underline"
        >
          waku.gg
        </a>{' '}
        to learn more
      </div>
    </footer>
  );
};
