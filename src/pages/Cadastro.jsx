import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export function Cadastro() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro("");

    try {
      // 1. Cria o usuário no Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      // 2. Grava os atributos no Firestore, incluindo o UID
      await setDoc(doc(db, "usuarios", user.uid), {
        uid: user.uid,
        nome,
        sobrenome,
        dataNascimento,
        email
      });

      alert("Usuário cadastrado com sucesso!");
      navigate("/login");
    } catch (error) {
      setErro("Erro ao realizar o cadastro. Tente novamente.");
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Criar Conta</h2>
      {erro && <p style={styles.error}>{erro}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          type="text" 
          placeholder="Nome" 
          value={nome} 
          onChange={(e) => setNome(e.target.value)} 
          required 
          style={styles.input}
        />
        <input 
          type="text" 
          placeholder="Sobrenome" 
          value={sobrenome} 
          onChange={(e) => setSobrenome(e.target.value)} 
          required 
          style={styles.input}
        />
        <input 
          type="date" 
          value={dataNascimento} 
          onChange={(e) => setDataNascimento(e.target.value)} 
          required 
          style={styles.input}
        />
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

        <button type="submit" style={styles.button}>Cadastrar</button>
      </form>

      <p style={styles.textLink}>
        Já possui conta? <Link to="/login">Faça login</Link>
      </p>
    </div>
  );
}

const styles = {
  container: {background: "#e589df", maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", fontFamily: "sans-serif" },
  title: { textAlign: "center", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "12px" },
  input: { padding: "10px", fontSize: "16px", borderRadius: "4px", border: "1px solid #ccc" },
  button: { padding: "12px", background: "#8b0282", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" },
  error: { color: "red", textAlign: "center", fontWeight: "bold" },
  textLink: { marginTop: "15px", textAlign: "center" }
};