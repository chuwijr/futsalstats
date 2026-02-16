# FutsalStats

Aplicación web ligera para gestionar partidos de fútbol sala con dos bloques principales:

- **Control directo de partido**: cronómetro a tiempo parado (2 partes de 25 minutos), control de periodo y reinicio.
- **Gestión de plantilla y estadísticas**: jugadores en pista, tiempo jugado por jugador y métricas del partido.

## Funcionalidades incluidas

- Cronómetro de **25:00** por parte con botones de iniciar/pausar.
- Cambio a segunda parte con reinicio del tiempo.
- Plantilla dinámica con límite de **5 jugadores en pista**.
- Acumulación automática de minutos de juego para jugadores en pista cuando el reloj está en marcha.
- Contadores manuales para:
  - tiros a puerta
  - tiros fuera
  - faltas cometidas
  - faltas recibidas
  - doble penalti
  - tarjeta amarilla
  - tarjeta roja
  - paradas del portero
  - goles a favor
  - goles en contra
  - tiempo muerto

## Ejecutar en local

Como es una app estática, basta con abrir `index.html` en el navegador.

Opcionalmente, con Python:

```bash
python3 -m http.server 8080
```

y abrir `http://localhost:8080`.
