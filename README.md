# Kotlin Website Migration (JetBrains Internship Task)

## Overview

This project is a migration of the Kotlin simplified 
website homepage to a modern React Router-based architecture with server-side rendering support.

## Features

* Migrated legacy project to React + React Router
* Preserved original layout and styling
* Maintained interactive components (tabs, UI elements)
* Implemented server-side rendering via Express
* Clean and modular component structure

## Setup

### Install dependencies

npm install

### Run development server

npm run dev

### Build project

npm run build

### Run production server

node server.js

## Project Structure

* src/routes → page sections
* routes/components → shared components
* src/assets → images and styles
* server.js → SSR server

## Notes

The Flask backend from the original project was not preserved, The project was rebuilt using a modern React-based architecture.
unfortunately, I had to use AI (ChatGPT) for the server.js file fix