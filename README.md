# Order Processing App (React + Node + TypeScript)

## Run locally

### Backend
```bash
cd backend
npm install
npm run dev
```
- API: http://localhost:4000/orders  
- Swagger: http://localhost:4000/docs  
- SSE: http://localhost:4000/events  

### Frontend
```bash
cd frontend
npm install
npm run dev
```
- App: http://localhost:5173  

### Storybook
```bash
cd frontend
npm run storybook
```
- Storybook: http://localhost:6006  

## Notes
- Added basic Storybook stories for **OrderForm** and **OrdersList**  
- SSE for live updates without page refresh  
- OpenAPI spec: [`openapi.yaml`](./openapi.yaml)  