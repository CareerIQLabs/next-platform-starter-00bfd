# Architecture Overview

## Core Pipeline
Prompt -> Intent Extractor -> Process DSL -> BPMN Compiler -> BPMN XML.

## Event-Driven Core
- Agent Event Bus for multi-agent coordination.
- Runtime Event Stream for simulation and observability.
- Telemetry service with correlation IDs and audit events.

## Extensibility
- Plugin-ready package boundaries.
- CRDT collaboration placeholder through event and graph abstractions.
