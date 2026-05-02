import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErro("");

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigate("/principal");
    } catch (error) {
      // Exibe a mensagem exigida caso o usuário não exista ou erre os dados
      setErro("Usuário não está cadastrado ou dados incorretos.");
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login</h2>
      {erro && <p style={styles.error}>{erro}</p>}

      <form onSubmit={handleLogin} style={styles.form}>
        <input 
          type="email" 
          placeholder="E-mail" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={styles.input}
        />
        <input 
          type="password" 
          placeholder="Senha" 
          value={senha} 
          onChange={(e) => setSenha(e.target.value)} 
          required 
          style={styles.input}
        />

        <button type="submit" style={styles.button}>Acessar Página Principal</button>
      </form>

      <p style={styles.textLink}>
        Não possui conta? <Link to="/cadastro">Cadastre-se</Link>
      </p>
    </div>
  );
}

const styles = {
  container: {maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", fontFamily: "sans-serif" },
  title: { textAlign: "center", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  input: { padding: "10px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" },
  button: { padding: "12px", background: "#600c63", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" },
  error: { color: "red", textAlign: "center", fontWeight: "bold" },
  textLink: { marginTop: "15px", textAlign: "center" }
};