# 🤞 Jujutsu Kaisen Mod - Minecraft 1.20.1

Bienvenido al **Jujutsu Kaisen Mod**, un proyecto de modificación avanzada para Minecraft 1.20.1 diseñado para traer el sistema de combate fluido, inmersivo y destructivo del universo de *Jujutsu Kaisen* directamente a tu mundo de supervivencia.

## 🎯 Objetivo del Proyecto

El propósito de este mod es evolucionar el combate mágico en Minecraft. A diferencia de los mods tradicionales basados puramente en ítems, este proyecto implementa una **arquitectura basada en atajos de teclado (keybinds)** y habilidades dinámicas (similar al legendario *Jujutsu Craft*), lo que permite a los jugadores desatar combos, técnicas malditas y expansiones de dominio de manera fluida y sin depender exclusivamente de su inventario de acceso rápido.

## ⚙️ Características Técnicas

*   **Sistema de Combate Basado en Keybinds**: Los ataques y técnicas se activan mediante pulsaciones y combinaciones de teclas, leyendo y prediciendo el input del cliente para una respuesta sin latencia.
*   **Arquitectura de Red Robusta (Packets)**: Todo el peso lógico (cálculo de daño, colisiones, efectos de partículas complejas) está asegurado del lado del servidor. Hemos creado un puente cliente-servidor para sincronizar las técnicas malditas garantizando cero *desync* en multijugador.
*   **Expansiones de Dominio (Domain Expansions)**:
    *   Implementación completa de la lógica de Dominio (Ej. *Malevolent Shrine* de Sukuna y *Infinite Void* de Gojo).
    *   Corrección de estabilidad profunda y sincronización de partículas para evitar cierres inesperados (crashes) cuando se dibujan cientos de efectos de área simultáneamente.
*   **Gestión de Energía Maldita y HUD Custom**: Integración de una interfaz gráfica (GUI) de alta fidelidad dibujada en la pantalla del jugador para rastrear el uso de energía y el enfriamiento de las técnicas (Cooldowns).
*   **Entidades y Modelos 3D Complejos**: Portado programático y mapeado de modelos personalizados para personajes icónicos, armaduras y ataques mágicos, permitiendo "boss fights" cinemáticas contra entidades como Sukuna o Gojo.

## 🛠️ Tecnologías Usadas

*   **Java 17** & **Minecraft Forge (1.20.1)**
*   Arquitectura de Envío de Paquetes (Custom Packets) de Forge.
*   Renderizado de GUI en cliente y manipulación de eventos de Render (TickEvents).
*   Sistemas de colisión y áreas de efecto (AABB bounding boxes).

## 🚀 Instalación (Desarrollo)

1. Clona este repositorio.
2. Asegúrate de tener el JDK 17 instalado en tu sistema.
3. Ejecuta `./gradlew genEclipseRuns` o `./gradlew genIntellijRuns` dependiendo de tu IDE.
4. Usa `./gradlew build` para compilar el `.jar` en la carpeta `/build/libs/`.

---
*Desarrollado por Guillear14*
