export default function Page() {
  // ダミーデータ（評価順に並んでいる想定）
  const books = [
    {
      id: 1,
      title: "React入門",
      image: "https://placehold.co/60x90?text=Book+1",
      rating: 5,
    },
    {
      id: 2,
      title: "JavaScript超大全",
      image: "https://placehold.co/60x90?text=Book+2",
      rating: 4,
    },
    {
      id: 3,
      title: "AIと未来",
      image: "https://placehold.co/60x90?text=Book+3",
      rating: 3,
    },
  ];

  return (
    <main style={{ maxWidth: "600px", margin: "0 auto", padding: "24px" }}>
      {/* 書籍ランキング枠 */}
      <div
        style={{
          background: "#f2f2f2",
          borderRadius: "8px",
          padding: "20px",
          marginBottom: "24px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <h2>書籍評価ランキング</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {books.map((book, idx) => (
            <li
              key={book.id}
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <span
                style={{
                  fontSize: "1.3em",
                  fontWeight: "bold",
                  width: "32px",
                  textAlign: "center",
                }}
              >
                {idx + 1}位
              </span>
              <img
                src={book.image}
                alt={book.title}
                style={{
                  width: "60px",
                  height: "90px",
                  objectFit: "cover",
                  margin: "0 16px",
                }}
              />
              <div>
                <div style={{ fontWeight: "bold", fontSize: "1.1em" }}>
                  {book.title}
                </div>
                <div style={{ color: "#555" }}>評価：{book.rating}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* 下の枠（とりあえず） */}
      <div
        style={{
          background: "#e0e7ff",
          borderRadius: "8px",
          padding: "24px",
          minHeight: "200px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        }}
      >
        <h3>とりあえずの枠</h3>
        <p>ここにコンテンツを追加できます。</p>
      </div>
    </main>
  );
}
