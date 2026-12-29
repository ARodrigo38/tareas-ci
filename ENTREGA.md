# Guía de entrega

## Publicación

Desde la carpeta del proyecto, con GitHub CLI autenticado y autorización para publicarlo
como repositorio público, ejecuta lo siguiente. Si usas el ZIP, inicializa primero Git
con `git init -b main && git add . && git commit -m "Proyecto final CI/CD"`.

```bash
gh repo create tareas-ci --public --source=. --remote=origin --push
URL=$(gh repo view --json url -q .url)
for archivo in README.md .github/workflows/workflow.yml .tekton/tasks.yml
do
  echo "$URL/blob/main/$archivo"
done
```

Las tres URL impresas corresponden a las preguntas 1, 2 y 3 en ese orden.
Para la pregunta 5 espera a que aparezca la ejecución en Actions y guarda el registro completo.
Comprueba que la conclusión sea success antes de entregar.

```bash
ID=$(gh run list --workflow workflow.yml --branch main --limit 1 --json databaseId -q '.[0].databaseId')
gh run watch "$ID" --exit-status
gh run view "$ID" --log > ../github-actions.txt
```

## Laboratorio OpenShift

En una terminal Bash del laboratorio con oc autenticado, abre el repositorio clonado y define
URL con la dirección pública de GitHub sin el sufijo .git. Verifica con `oc project` que
estás en un proyecto de práctica vacío con OpenShift Pipelines v1, almacenamiento dinámico,
registro interno y Builds habilitados. La cuenta pipeline debe poder iniciar builds binarios,
consultar imágenes y logs y administrar deployments. El script crea recursos en el proyecto actual.

```bash
bash run.sh "$URL"
oc get pipelineruns
```

4. En Storage → PersistentVolumeClaims → tareas-ci-pvc → Details captura nombre, proyecto,
   capacidad y estado Bound. Guarda oc-pipelines-console-pvc-details.png.
6. En Pipelines → Pipelines → tareas-ci → Details captura las cuatro tareas y sus conexiones.
   Guarda oc-pipelines-oc-final.png.
7. Abre la última ejecución en PipelineRuns. Cuando aparezca Succeeded con todas las tareas
   verdes, guarda oc-pipelines-oc-green.png.
8. Copia la salida real de los registros obtenidos con los comandos siguientes.

```bash
oc rollout status deployment/tareas-ci
oc logs deployment/tareas-ci --timestamps | tee ../openshift-logs.txt
```

En el curso selecciona Comenzar la tarea, completa los ocho campos, revisa los enlaces y
archivos, selecciona Enviar tarea y consulta los comentarios del evaluador.
