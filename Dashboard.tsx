import { memo, useMemo } from 'react';

function Dashboard() {
  const stats = useMemo(() => {
    return Array.from({ length: 500 }).length;
  }, []);

  return <h1>Dashboard Loaded | Records: {stats}</h1>;
}

export default memo(Dashboard);