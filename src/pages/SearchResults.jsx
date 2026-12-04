import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../firebase';
import PackageCard from '../components/PackageCard';
import { fallbackPackages, getDurationDays, getSearchCorrection, matchesTourSearch } from '../utils/tourSearch';

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    if (!queryParam.trim()) {
      setPackages([]);
      return;
    }

    const packagesRef = collection(db, 'packages');

    const unsubscribe = onSnapshot(packagesRef, (snapshot) => {
      setPackages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [queryParam]);

  const filteredPackages = useMemo(() => {
    const normalized = queryParam.trim().toLowerCase();

    if (!normalized) return [];

    const combinedPackages = [...packages, ...fallbackPackages]
      .filter((pkg, index, self) => {
        const key = pkg?.id || pkg?.name;
        return key && self.findIndex((item) => (item?.id || item?.name) === key) === index;
      })
      .filter((pkg) => matchesTourSearch(pkg, normalized))
      .sort((a, b) => getDurationDays(a) - getDurationDays(b));

    return combinedPackages;
  }, [packages, queryParam]);

  const correction = useMemo(() => getSearchCorrection(queryParam, [...packages, ...fallbackPackages]), [packages, queryParam]);

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Search Results</h1>
        <p className="mt-2 text-slate-600">
          Showing trips for <span className="font-semibold text-[#a34f12]">{queryParam}</span>
          {correction && <> <span className="text-slate-400">— showing matches for</span> <span className="font-semibold text-[#a34f12]">{correction}</span></>}
        </p>
      </div>

      {filteredPackages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
          <p className="text-lg font-medium">No matching trips found yet.</p>
          <p className="mt-2">Try a broader term like Maharashtra, Honeymoon, or a destination name.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/domestic/maharashtra" className="rounded-full bg-[#5a2f16] px-4 py-2 text-sm font-medium text-white">
          Maharashtra Tours
        </Link>
        <Link to="/romantic-honeymoon" className="rounded-full border border-[#5a2f16]/20 px-4 py-2 text-sm font-medium text-[#5a2f16]">
          Honeymoon Packages
        </Link>
      </div>
    </div>
  );
}
