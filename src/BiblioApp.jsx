import { useMemo, useState } from 'react'
import { libros } from '../data/libros'
import FiltroEstado from '../components/FiltroEstado.jsx'
import ListaLibros from '../components/ListaLibros.jsx'

function BiblioApp() {
  const [estadoSeleccionado, setEstadoSeleccionado] = useState('Todos')
  const [soloNovedades, setSoloNovedades] = useState(false)
  const [terminoBusqueda, setTerminoBusqueda] = useState('')

  const librosFiltrados = useMemo(() => {
    return libros.filter((libro) => {
      const cumpleEstado =
        estadoSeleccionado === 'Todos' || libro.estado === estadoSeleccionado
      const cumpleNovedad = !soloNovedades || libro.esNovedad
      const texto = `${libro.titulo} ${libro.autores.join(' ')} ${libro.editorial}`.toLowerCase()
      const cumpleBusqueda = terminoBusqueda.trim() === '' || texto.includes(terminoBusqueda.toLowerCase())
      return cumpleEstado && cumpleNovedad && cumpleBusqueda
    })
  }, [estadoSeleccionado, soloNovedades, terminoBusqueda])

  return (
    <main className="biblio-app">
      <header className="hero-biblio">
        <div className="hero-body">
          <h1>BiblioApp</h1>
          <p className="intro">
            Explora los libros disponibles, filtra por estado y descubre las novedades.
          </p>
        </div>
      </header>

      <section className="panel-filtros" aria-label="Filtros de libros">
        <FiltroEstado
          estadoSeleccionado={estadoSeleccionado}
          onChangeEstado={setEstadoSeleccionado}
          soloNovedades={soloNovedades}
          onChangeNovedades={setSoloNovedades}
          terminoBusqueda={terminoBusqueda}
          onChangeBusqueda={setTerminoBusqueda}
        />
      </section>

      <section className="lista-contenedor">
        <div className="lista-header">
          <h2>Libros</h2>
          <p>
            {librosFiltrados.length} libro{librosFiltrados.length === 1 ? '' : 's'} encontrado{librosFiltrados.length === 1 ? '' : 's'}.
          </p>
        </div>
        <ListaLibros libros={librosFiltrados} />
      </section>
    </main>
  )
}

export default BiblioApp
