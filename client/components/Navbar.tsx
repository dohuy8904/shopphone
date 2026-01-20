export default function SearchBar() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!keyword.trim()) {
      setResults([]);
      setShow(false);
      return;
    }

    const timeout = setTimeout(async () => {
      const res = await api.get("/api/products/search", {
        params: { q: keyword },
      });
      setResults(res.data);
      setShow(true);
    }, 300);

    return () => clearTimeout(timeout);
  }, [keyword]);

  return (
    <div className="relative w-full">
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Tìm iPhone, Samsung..."
        className="w-full px-4 py-2 rounded-lg text-black"
      />

      {show && results.length > 0 && (
        <div className="absolute z-50 w-full bg-white mt-2 rounded-lg shadow">
          {results.map(p => (
            <Link
              key={p._id}
              to={`/product/${p._id}`}
              onClick={() => setShow(false)}
              className="flex gap-3 px-4 py-3 hover:bg-gray-100"
            >
              <img src={p.images?.[0]} className="w-12 h-12" />
              <div>
                <p className="font-semibold">{p.name}</p>
                <p className="text-red-600">{p.price.toLocaleString()} ₫</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
