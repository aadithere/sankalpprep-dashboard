function S({ className = '', style }) {
  return <div aria-hidden="true" className={`pp-skeleton ${className}`} style={style} />;
}

function CardSkeleton({ className = '', children }) {
  return <div className={`pp-card p-6 ${className}`}>{children}</div>;
}

function HeaderSkeleton() {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="space-y-3">
        <S className="h-3 w-28" />
        <S className="h-9 w-64 max-w-[70vw]" />
        <S className="h-4 w-[420px] max-w-[80vw]" />
      </div>
      <S className="h-10 w-32 rounded-full" />
    </div>
  );
}

function ListRows({ rows = 5 }) {
  return (
    <div className="mt-5 flex flex-col gap-4">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <S className="h-10 w-10 shrink-0 rounded-[14px]" />
          <div className="flex-1 space-y-2">
            <S className="h-3.5 w-2/3" />
            <S className="h-3 w-1/3" />
          </div>
          <S className="hidden h-6 w-16 rounded-full sm:block" />
        </div>
      ))}
    </div>
  );
}

export default function PageSkeleton({ path }) {
  let body;

  if (path.startsWith('/study')) {
    body = (
      <>
        <HeaderSkeleton />
        <S className="mb-4 h-5 w-32" />
        <div className="grid gap-5 lg:grid-cols-2">
          <S className="h-[220px] rounded-[20px]" />
          <S className="h-[220px] rounded-[20px]" />
        </div>
        <S className="mt-5 h-[92px] rounded-[20px]" />
        <div className="mt-8 grid gap-5 lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-8">
            <S className="h-5 w-48" />
            <S className="mt-3 h-4 w-72 max-w-full" />
            <div className="mt-4 flex gap-2">
              <S className="h-7 w-24 rounded-full" />
              <S className="h-7 w-20 rounded-full" />
              <S className="h-7 w-24 rounded-full" />
            </div>
            <ListRows rows={5} />
          </CardSkeleton>
          <div className="flex flex-col gap-5 lg:col-span-4">
            <CardSkeleton>
              <S className="h-5 w-32" />
              <ListRows rows={4} />
            </CardSkeleton>
            <S className="h-[200px] rounded-[20px]" />
          </div>
        </div>
      </>
    );
  } else if (path.startsWith('/progress')) {
    body = (
      <>
        <HeaderSkeleton />
        <div className="grid gap-5 lg:grid-cols-12">
          <S className="h-[360px] rounded-[20px] lg:col-span-7" />
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
            {[0, 1, 2, 3].map(i => (
              <CardSkeleton key={i}>
                <S className="h-10 w-10 rounded-[14px]" />
                <S className="mt-5 h-3 w-24" />
                <S className="mt-2 h-8 w-28" />
              </CardSkeleton>
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-8">
            <S className="h-5 w-56" />
            <S className="mt-2 h-4 w-44" />
            <div className="mt-6 flex h-[250px] items-end gap-4">
              {[55, 70, 60, 85, 78].map((h, i) => (
                <S key={i} className="flex-1 rounded-t-xl" style={{ height: `${h}%` }} />
              ))}
            </div>
          </CardSkeleton>
          <CardSkeleton className="lg:col-span-4">
            <S className="h-5 w-40" />
            <div className="mt-6 flex justify-center">
              <S className="h-[150px] w-[150px] rounded-full" />
            </div>
            <div className="mt-6 space-y-4">
              {[0, 1, 2].map(i => (
                <S key={i} className="h-9 w-full" />
              ))}
            </div>
          </CardSkeleton>
        </div>
      </>
    );
  } else if (path.startsWith('/explore')) {
    body = (
      <>
        <HeaderSkeleton />
        <CardSkeleton>
          <S className="h-12 w-full rounded-2xl" />
          <div className="mt-4 flex gap-2">
            {[0, 1, 2, 3, 4].map(i => (
              <S key={i} className="h-8 w-24 rounded-full" />
            ))}
          </div>
          <div className="mt-4 flex gap-2.5 border-t border-line-2 pt-4">
            {[0, 1, 2].map(i => (
              <S key={i} className="h-11 w-36 rounded-2xl" />
            ))}
          </div>
        </CardSkeleton>
        <S className="mb-4 mt-8 h-5 w-40" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <CardSkeleton key={i}>
              <div className="flex items-start justify-between">
                <S className="h-11 w-11 rounded-2xl" />
                <S className="h-6 w-16 rounded-full" />
              </div>
              <S className="mt-4 h-4 w-4/5" />
              <S className="mt-2 h-3 w-3/5" />
              <S className="mt-8 h-3 w-1/2" />
            </CardSkeleton>
          ))}
        </div>
      </>
    );
  } else if (path.startsWith('/doubts')) {
    body = (
      <>
        <HeaderSkeleton />
        <div className="grid gap-5 lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-4">
            <S className="h-5 w-32" />
            <div className="mt-5 space-y-6">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="space-y-2">
                  <S className="h-6 w-20 rounded-full" />
                  <S className="h-3.5 w-4/5" />
                  <S className="h-3 w-full" />
                </div>
              ))}
            </div>
          </CardSkeleton>
          <CardSkeleton className="flex min-h-[600px] flex-col lg:col-span-8">
            <div className="flex items-center gap-3">
              <S className="h-11 w-11 rounded-full" />
              <div className="space-y-2">
                <S className="h-3.5 w-36" />
                <S className="h-3 w-28" />
              </div>
            </div>
            <div className="mt-7 flex-1 space-y-5">
              <S className="h-16 w-3/4 rounded-2xl" />
              <S className="ml-auto h-16 w-2/3 rounded-2xl" />
              <S className="h-14 w-3/4 rounded-2xl" />
              <S className="ml-auto h-16 w-1/2 rounded-2xl" />
            </div>
            <S className="mt-6 h-12 w-full rounded-2xl" />
          </CardSkeleton>
        </div>
      </>
    );
  } else if (path.startsWith('/profile')) {
    body = (
      <>
        <HeaderSkeleton />
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-5 lg:col-span-4">
            <CardSkeleton>
              <S className="h-24 w-full rounded-2xl" />
              <div className="-mt-8 flex items-end gap-4">
                <S className="h-[76px] w-[76px] rounded-[24px] border-4 border-surface" />
              </div>
              <S className="mt-4 h-6 w-44" />
              <S className="mt-2 h-4 w-36" />
              <S className="mt-4 h-10 w-full rounded-full" />
            </CardSkeleton>
            <CardSkeleton>
              <S className="h-5 w-44" />
              <div className="mt-5 space-y-5">
                {[0, 1, 2].map(i => (
                  <S key={i} className="h-8 w-full" />
                ))}
              </div>
            </CardSkeleton>
          </div>
          <CardSkeleton className="lg:col-span-8">
            <S className="h-5 w-40" />
            <div className="mt-6 space-y-6">
              {[0, 1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center gap-4">
                  <S className="h-11 w-11 rounded-2xl" />
                  <div className="flex-1 space-y-2">
                    <S className="h-3 w-32" />
                    <S className="h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </CardSkeleton>
        </div>
      </>
    );
  } else if (path.startsWith('/test-history')) {
    body = (
      <>
        <HeaderSkeleton />
        <S className="mb-6 h-11 w-80 rounded-full" />
        <div className="grid gap-5 md:grid-cols-2">
          <CardSkeleton>
            <S className="h-4 w-32" />
            <S className="mt-5 h-10 w-36" />
          </CardSkeleton>
          <CardSkeleton>
            <S className="h-4 w-32" />
            <S className="mt-5 h-10 w-36" />
          </CardSkeleton>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-7">
            <S className="h-5 w-56" />
            <div className="mt-8 flex h-[220px] items-end gap-10 px-10 pb-8">
              {[75, 80, 78].map((h, i) => (
                <S key={i} className="flex-1 rounded-t-xl" style={{ height: `${h}%` }} />
              ))}
            </div>
          </CardSkeleton>
          <CardSkeleton className="lg:col-span-5">
            <S className="h-5 w-40" />
            <div className="mt-8 grid grid-cols-[repeat(12,1fr)] gap-2">
              {Array.from({ length: 84 }).map((_, i) => (
                <S key={i} className="aspect-square rounded-[4px]" />
              ))}
            </div>
          </CardSkeleton>
        </div>
        <CardSkeleton className="mt-5">
          <S className="h-5 w-32" />
          <div className="mt-6 space-y-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-6">
                <S className="h-4 flex-1" />
                <S className="h-4 w-24" />
                <S className="h-6 w-16 rounded-full" />
                <S className="h-4 w-16" />
                <S className="hidden h-4 w-24 md:block" />
              </div>
            ))}
          </div>
        </CardSkeleton>
      </>
    );
  } else if (path.startsWith('/review')) {
    body = (
      <>
        <S className="mb-4 h-4 w-40" />
        <HeaderSkeleton />
        <div className="grid gap-5 lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-8">
            <div className="flex gap-2">
              {[0, 1, 2].map(i => (
                <S key={i} className="h-6 w-20 rounded-full" />
              ))}
            </div>
            <S className="mt-4 h-6 w-80 max-w-full" />
            <S className="mt-2 h-4 w-56" />
            <S className="mt-6 h-4 w-full" />
            <S className="mt-2.5 h-4 w-full" />
            <S className="mt-2.5 h-4 w-2/3" />
            <div className="mt-7 space-y-3">
              {[0, 1, 2, 3].map(i => (
                <S key={i} className="h-14 w-full rounded-2xl" />
              ))}
            </div>
            <div className="mt-6 flex gap-3 border-t border-line-2 pt-5">
              <S className="h-10 w-40 rounded-full" />
              <S className="h-10 w-36 rounded-full" />
            </div>
          </CardSkeleton>
          <div className="flex flex-col gap-5 lg:col-span-4">
            <CardSkeleton>
              <S className="h-5 w-44" />
              <div className="mt-5 space-y-5">
                {[0, 1, 2, 3, 4].map(i => (
                  <S key={i} className="h-4 w-full" />
                ))}
              </div>
            </CardSkeleton>
            <CardSkeleton>
              <S className="h-5 w-32" />
              <S className="mt-5 h-12 w-full rounded-2xl" />
            </CardSkeleton>
            <S className="h-[130px] rounded-[20px]" />
          </div>
        </div>
      </>
    );
  } else if (path.startsWith('/tests')) {
    body = (
      <>
        <HeaderSkeleton />
        <S className="h-[260px] rounded-[26px]" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <S className="h-[330px] rounded-[24px]" />
          <S className="h-[330px] rounded-[24px]" />
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-7">
            <S className="h-5 w-56" />
            <ListRows rows={3} />
          </CardSkeleton>
          <CardSkeleton className="lg:col-span-5">
            <S className="h-5 w-44" />
            <ListRows rows={3} />
          </CardSkeleton>
        </div>
      </>
    );
  } else if (path.startsWith('/foundation')) {
    body = (
      <>
        <HeaderSkeleton />
        <S className="h-[260px] rounded-[26px]" />
        <S className="mb-4 mt-10 h-5 w-52" />
        <div className="mb-5 flex gap-2">
          {[0, 1, 2, 3, 4].map(i => (
            <S key={i} className="h-8 w-24 rounded-full" />
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <CardSkeleton key={i}>
              <S className="h-6 w-24 rounded-full" />
              <S className="mt-4 h-4 w-4/5" />
              <S className="mt-2 h-3 w-3/5" />
              <S className="mt-8 h-9 w-32 rounded-full" />
            </CardSkeleton>
          ))}
        </div>
      </>
    );
  } else {
    body = (
      <>
        <HeaderSkeleton />
        <div className="grid gap-5 lg:grid-cols-2">
          <S className="h-[220px] rounded-[20px]" />
          <S className="h-[220px] rounded-[20px]" />
        </div>
        <CardSkeleton className="mt-5">
          <ListRows rows={5} />
        </CardSkeleton>
      </>
    );
  }

  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading page…</span>
      {body}
    </div>
  );
}
