#!/bin/bash
set -euo pipefail
url=${1:?Indica la URL HTTPS del repositorio público}
[[ "$url" =~ ^https://github.com/[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]] || exit 2
oc project
oc apply -f .tekton/tasks.yml
oc apply -f .tekton/pipeline.yml
if ! oc get bc tareas-ci >/dev/null 2>&1; then
  oc new-build --name=tareas-ci --binary --strategy=docker
fi
oc create -f - <<YAML
apiVersion: tekton.dev/v1
kind: PipelineRun
metadata:
  generateName: tareas-ci-
spec:
  pipelineRef: {name: tareas-ci}
  taskRunTemplate: {serviceAccountName: pipeline}
  params: [{name: url, value: "$url"}]
  workspaces:
    - name: shared
      persistentVolumeClaim: {claimName: tareas-ci-pvc}
YAML
