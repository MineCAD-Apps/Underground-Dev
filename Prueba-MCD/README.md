# Prueba de carga remota MCD

Este repositorio y GitHub Pages son públicos. Solo se permiten datos sintéticos o expresamente autorizados para distribución pública en forma cifrada. El cifrado no sustituye el control de acceso; no publicar contraseñas ni utilizar la clave pública de la demostración.

1. Cifra un JSON de mallas con el encoder MineCAD (MCD1, representación de mallas MCDB).
2. Puedes usar `geometria.mcd` o conservar su nombre si es el único archivo `.mcd` de este directorio. Si hay varios, `geometria.mcd` identifica el archivo activo.
3. Súbelo a este directorio en la rama `main` de Underground-Dev.
4. Espera a que finalice la acción **Publicar visor DEV**.
5. Abre https://minecad-apps.github.io/Underground-Dev/index.html?zone=Prueba-MCD y usa la contraseña propia del archivo.

La compilación valida la cabecera MCD1, genera models.json y publica el archivo elegido con el nombre `geometria.mcd`, sin modificar su contenido cifrado. No toma modelos del repositorio Underground original. La prueba local y las demos siguen disponibles por separado.

No subir STL, MCDB sin cifrar, JSON originales ni claves. Quitar el archivo del repositorio no garantiza su eliminación del historial de Git o de copias descargadas.
