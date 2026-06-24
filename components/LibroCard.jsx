function LibroCard({ libro }) {
  return (
    <article className="libro-card">
      <div className="libro-card-top">
        <div>
          <h3>{libro.titulo}</h3>
          <p className="autores">{libro.autores.join(', ')}</p>
        </div>
        {libro.esNovedad && <span className="etiqueta-nuevo">Nuevo</span>}
      </div>

      <div className="libro-meta">
        <span>{libro.editorial}</span>
        <span>{libro.anio}</span>
        <span className={`estado estado-${libro.estado.toLowerCase()}`}>{libro.estado}</span>
      </div>

      <p className="resumen">{libro.resumen}</p>
    </article>
  )
}

export default LibroCard
