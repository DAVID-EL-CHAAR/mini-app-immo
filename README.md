# 🏡 Mini Application Immobilière – Projet Fullstack (Test Technique)

Ce projet est une mini application immobilière permettant de créer, afficher, modifier et supprimer des biens immobiliers.  
Il est composé d’un **frontend React + TypeScript** et d’un **backend Node.js + Express + Zod**.

L’objectif était de démontrer :

- Une architecture claire et scalable
- Une séparation propre du code (routes, services, validation, modèles)
- Une API REST simple et robuste
- Une interface moderne, responsive et agréable à utiliser
- Des bonnes pratiques professionnelles côté front et backend

---

# 📦 Fonctionnalités

## 🎨 Frontend (React + TypeScript)
- Page Liste avec affichage sous forme de cartes modernes
- Grid responsive (1–3 colonnes selon la taille de l’écran)
- Animations : fade-in + hover (effet professionnel)
- Page détail avec grande photo et mise en page propre
- Formulaire de création et modification moderne (UI claire)
- Navigation complète avec React Router
- Architecture propre (components, pages, services, types)

---

## ⚙ Backend (Node.js + Express + Zod)
- API REST complète :
  - `GET /items` : récupérer tous les biens
  - `GET /items/:id` : récupérer un bien
  - `POST /items` : créer un nouveau bien
  - `PUT /items/:id` : modifier un bien
  - `DELETE /items/:id` : supprimer un bien
- Validation des entrées avec **Zod**
- Architecture structurée :
  - `routes/` → endpoints
  - `services/` → logique métier
  - `schemas/` → validation
  - `models/` → types de données
  - `data/` → mock data
- Génération d’ID via `crypto.randomUUID()`

---

# 🧱 Architecture du projet

## 🟦 Structure globale
