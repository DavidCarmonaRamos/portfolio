---
title: "La placa perdida"
summary: "Juego de pistas para móvil ambientado en 1890, creado para acompañar una yincana de cumpleaños."
date: "2026-12-04"
draft: false
tags:
- HTML
- CSS
- Javascript
- GitHub Pages
demoUrl: https://dilix04.github.io/la-placa-perdida/
repoUrl: https://github.com/Dilix04/la-placa-perdida
---

## Descripción

Web que hace de guía en una yincana sensorial para un 30 cumpleaños. Los jugadores investigan desde el móvil la desaparición de una placa fotográfica en un estudio de 1890, superan pruebas relacionadas con los sentidos y terminan señalando a un sospechoso.

## Funcionalidades

- Recorrido individual para cada jugador, con su propio orden de pruebas.
- Sopa de letras interactiva y mensaje en código morse con sonido.
- Expediente con las pistas conseguidas y acusación final.
- La partida se guarda en el móvil, así que se puede cerrar la página y continuar después.

## Cómo está hecho

Es una página estática en HTML, CSS y JavaScript, sin frameworks ni servidor, publicada en GitHub Pages. El sonido se genera con la Web Audio API, el progreso se guarda en el navegador y los textos de las pistas están ofuscados para que no se lean a simple vista en el código.
