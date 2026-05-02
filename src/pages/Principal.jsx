import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export function Principal() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Escuta em tempo real o estado de autenticação
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Busca os dados no Firestore vinculados pelo UID do usuário logado
          const docRef = doc(db, "usuarios", user.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUserData(docSnap.data());
          } else {
            console.log("Documento não encontrado no Firestore.");
          }
        } catch (error) {
          console.error("Erro ao buscar dados do Firestore:", error);
        } finally {
          setLoading(false);
        }
      } else {
        // Se não houver usuário autenticado, manda de volta para o login
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Carregando dados...</h2>;
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Página Principal</h2>
      
      {userData ? (
        <div style={styles.card}>
          <p><strong>Nome:</strong> {userData.nome}</p>
          <p><strong>Sobrenome:</strong> {userData.sobrenome}</p>
          <p><strong>Data de Nascimento:</strong> {userData.dataNascimento}</p>
        </div>
      ) : (
        <p>Dados não encontrados no banco de dados.</p>
      )}

      <button onClick={handleLogout} style={styles.button}>Sair da Conta</button>
    </div>
  );
}

const styles = {
  container: {height: 300,maxWidth: "500px",background: "#e594db", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", fontFamily: "sans-serif" },
  title: { textAlign: "center", marginBottom: "20px", color:"#ffffff" },
  card: { background: "#f8f9fa", padding: "15px", borderRadius: "6px", marginBottom: "20px", border: "1px solid #e2e8f0" },
  button: { width: "100%", padding: "12px", background: "#a20690", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" }
};