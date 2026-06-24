import LibroCard from './LibroCard.jsx'

function ListaLibros({ libros }) {
  if (libros.length === 0) {
    return <p className="sin-resultados">No hay libros que coincidan con esos filtros.</p>
  }

  return (
    <div className="lista-libros">
      {libros.map((libro) => (
        <LibroCard key={libro.id} libro={libro} />
      ))}
    </div>
  )
}

export default ListaLibros
