import { useState } from "react";

function App(){

  const [repoUrl, setRepoUrl] = useState("");
  const [usuario, setUsuario] = useState("");
  const [repositorio, setRepositorio] = useState("");
  const [repoData, setRepoData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [readme, setReadme] = useState("");
  const [mensajeN8n, setMensajeN8n] = useState("");
  const [estadoN8n, setestadoN8n] = useState("");
  const [horaN8n, setHoraN8n] = useState("");

const analizarRepo = async () => {
  try {
    setLoading(true);
    setError("");

    const partes = repoUrl.split("/");
    const usuarioGitHub = partes[3];
    const repoGitHub = partes[4];

    const respuesta = await fetch(
      `https://api.github.com/repos/${usuarioGitHub}/${repoGitHub}`
    );

    if (!respuesta.ok) {
      throw new Error("Repositorio no encontrado");
    }

    const datos = await respuesta.json();

    setUsuario(usuarioGitHub);
    setRepositorio(repoGitHub);
    setRepoData(datos);

    const readmeResponse = await fetch(
      `https://api.github.com/repos/${usuarioGitHub}/${repoGitHub}/readme`
    );
    const readmeData = await readmeResponse.json();
    const readmeTexto = atob(readmeData.content);
    setReadme(readmeTexto);
  } catch (err) {
    if (err instanceof Error) {
      setError(err.message);
    } else {
      setError("Ocurrió un error inesperado");
    }
  } finally {
    setLoading(false);
  }
};

const probarN8n = async () => {
  console.log("Entro a n8n");
  try {
    const respuesta = await fetch(
      "http://localhost:5678/webhook-test/repo-analyzer",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          usuario,
          repositorio,
          repoUrl,
        }),
      }
    );
    console.log("Status: ", respuesta.status);

    const datos = await respuesta.json();
    setMensajeN8n(datos.mensaje);
    setestadoN8n("✅ Conectado");

    const horaActual = new Date().toLocaleDateString();
    setHoraN8n(horaActual);
  } catch (error) {
    setestadoN8n("❌ Error de conexión");
    setMensajeN8n("");
    setHoraN8n("");
    console.error(error);
  }
};

  return (
    <div className={darkMode ? "app dark" : "app"}>
    <div className="container">

      <img src="/icon.png" alt="Logo" className="logo" />
      <h1>Github Repo Analyzer</h1>
      <h2 className="subtitle">Repository Intelligence</h2>
      <p className="description">Powered By <span>React</span> · <span>GitHub API</span> · <span>n8n</span></p>

      <button className="theme-btn" 
      onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️" : "🌙"}
      </button>



      <input type="text" placeholder="https://github.com/usuario/repositorio" value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} />

      <button onClick={analizarRepo}>Analizar</button>
      <button onClick={probarN8n}>Enviar a n8n</button>

<div className="results">

  <h3>Resultados</h3>

  {loading && (
    <p> Analizando repositorio...</p>
  )}
  
  {error && (
    <p>{error}</p>
  )}
  <p>
    <strong>Usuario:</strong> {usuario}
  </p>

  <p>
    <strong>Repositorio:</strong> {repositorio}
  </p>

  {repoData && (
    <div className="repo-card">
      <img src={repoData.owner.avatar_url} alt="Avatar" width="80" />
      <p>
        <strong>Nombre:</strong> {repoData.name}
      </p>

      <p>
        <strong>Descripción:</strong> {repoData.description}
      </p>

      <p>
        <strong>Lenguaje:</strong> {repoData.language}
      </p>

      <p>
        <strong>⭐ Stars:</strong> {repoData.stargazers_count}
      </p>

      <p>
        <strong>🍴 Forks:</strong> {repoData.forks_count}
      </p>

      <p>
        <strong>👁️ Watchers:</strong> {repoData.watchers_count}
      </p>

      <p>
        <strong>⚠️ Issues abiertas:</strong> {repoData.open_issues_count}
      </p>

      <p>
        <strong>📜 Licencia:</strong> {repoData.license?.name || "No especificada"}
      </p>

      <p>
        <strong>📁 Creado:</strong>{""} {new Date(repoData.created_at).toLocaleDateString()}
      </p>

      <p>
        <strong>🔄 Actualizado:</strong>{""} {new Date(repoData.updated_at).toLocaleDateString()}
      </p>

      <p>
        <strong>📦 Tamaño:</strong>{repoData.size} KB
      </p>

      {readme && (
        <div className="readme-section">
          <h3>📄 README</h3>
          
          <pre>{readme.slice(0, 2000)}</pre>
        </div>
      )}

      {repoData.homepage && (
        <p>
          <a href={repoData.homepage}
          target="_blank"
          rel="noreferrer"> 🌐 Sitio web </a>
        </p>
      )}

      <a href={repoData.html_url} target="_blank" rel="noreferrer"> Ver repositorio en GitHub
      </a>
      </div>

  )}
          {(mensajeN8n || estadoN8n !== "Desconectado") && (
        <div className="results">

     <h2>🤖 Respuesta de n8n</h2>

     <p>
      <strong>Estado:</strong> {estadoN8n}
     </p>

     <p>
      <strong>Mensaje:</strong>
     </p>

     <div className="mensaje-box">{mensajeN8n}</div>

     <p>
      <strong>Hora:</strong> {horaN8n}
     </p>

</div>
)}

</div>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Miguel Valencia</p>
        <p>GitHub Repo Analyzer</p>

        <p>
          Desarrollado con React ⚛️ y GitHub API
        </p>
      </footer>
    </div>
    </div>
  );
}

export default App
