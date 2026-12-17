/** Admin login-screen logo. */
export default function Logo() {
  return (
    <div style={{ fontFamily: "Georgia, serif", textAlign: "center", lineHeight: 1 }}>
      <div style={{ fontSize: 44, fontWeight: 600, letterSpacing: "-0.02em" }}>
        Eazy<em style={{ color: "#a9743a", fontWeight: 500 }}>Wed</em>
      </div>
      <div style={{ marginTop: 8, fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", opacity: 0.7 }}>
        Admin
      </div>
    </div>
  );
}
