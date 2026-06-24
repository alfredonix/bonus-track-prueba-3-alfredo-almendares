import { useEffect, useState } from 'react'

const estados = ['Todos', 'Disponible', 'Prestado', 'Reservado']

function FiltroEstado({
  estadoSeleccionado,
  onChangeEstado,
  soloNovedades,
  onChangeNovedades,
  terminoBusqueda,
  onChangeBusqueda,
}) {
  const [estadoLocal, setEstadoLocal] = useState(estadoSeleccionado)
  const [busquedaLocal, setBusquedaLocal] = useState(terminoBusqueda)

  useEffect(() => {
    setEstadoLocal(estadoSeleccionado)
  }, [estadoSeleccionado])

  useEffect(() => {
    setBusquedaLocal(terminoBusqueda)
  }, [terminoBusqueda])

  const handleEstadoClick = (estado) => {
    setEstadoLocal(estado)
    onChangeEstado(estado)
  }

  const handleBusquedaChange = (event) => {
    const valor = event.target.value
    setBusquedaLocal(valor)
    onChangeBusqueda(valor)
  }

  return (
    <div className="filtros">
      <div className="filtro-item filtro-estado">
        <label>Filtrar por estado</label>
        <div className="estado-botones">
          {estados.map((estado) => (
            <button
              key={estado}
              type="button"
              className={`estado-boton ${estadoLocal === estado ? 'activo' : ''} estado-boton-${estado.toLowerCase()}`}
              onClick={() => handleEstadoClick(estado)}
            >
              {estado}
            </button>
          ))}
        </div>
      </div>

      <div className="filtro-item">
        <label htmlFor="busqueda">Buscar libro</label>
        <input
          id="busqueda"
          type="search"
          value={busquedaLocal}
          onChange={handleBusquedaChange}
          placeholder="Título, autor o editorial"
        />
      </div>

      <div className="filtro-check">
        <input
          id="novedades"
          type="checkbox"
          checked={soloNovedades}
          onChange={(event) => onChangeNovedades(event.target.checked)}
        />
        <label htmlFor="novedades">Mostrar solo novedades</label>
      </div>
    </div>
  )
}

export default FiltroEstado
