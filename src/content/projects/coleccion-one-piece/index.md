---
title: "Colección One Piece TCG"
summary: "Aplicación web instalable para consultar más de 5.000 cartas de One Piece Card Game y gestionar una colección personal."
date: "2026-12-22"
draft: false
tags:
- React
- Typescript
- Vite
- PWA
- Supabase
- Cloudflare Workers
- Vitest
---

## Descripción

Aplicación web para coleccionistas de One Piece Card Game. Reúne el catálogo completo de cartas y versiones y permite a cada usuario llevar su colección desde el ordenador o el móvil, con acceso mediante cuenta propia.

Es un proyecto de uso personal, por lo que ni la aplicación ni el código son públicos.

## Funcionalidades

- Búsqueda por nombre o código y filtros por expansión, color y versión.
- Colección personal con cantidad, estado e idioma de cada copia, y progreso por expansión.
- Registro de préstamos, cartas en venta y lista de deseos, con enlaces públicos de solo lectura.
- Constructor de mazos que aplica las normas oficiales y exporta el mazo como imagen.
- Instalable como aplicación y con consulta de la última copia guardada cuando no hay conexión.

## Cómo está hecho

- **Interfaz:** React y TypeScript, compilados con Vite.
- **Datos:** Supabase, con reglas de seguridad por fila para que cada usuario acceda solo a lo suyo.
- **Despliegue:** Cloudflare Workers, con un pequeño servicio que sirve y guarda en caché las imágenes.
- **Calidad:** pruebas automáticas con Vitest sobre la lógica de colección, mazos, búsqueda y copias de seguridad.
