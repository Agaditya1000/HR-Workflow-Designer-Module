# HR Automate Studio

A complete, production-quality HR Workflow Designer built with React, React Flow, TypeScript, and TailwindCSS. This tool allows HR admins to visually create workflow diagrams, configure each node, and simulate workflow execution through an intuitive dashboard interface.

## 🚀 Features

### 1. Dashboard & Navigation
- **Left Navigation Sidebar**: Clean navigation with sections (General, Automation, Resources)
- **Dashboard View**: Overview with stats cards, quick actions, and recent activity
- **Collapsible Sidebar**: Expandable/collapsible navigation for better space management
- **Active State Indicators**: Visual feedback for current page/section

### 2. Workflow Canvas (React Flow)
- **Drag-and-drop canvas** supporting 5 node types:
  - **Start Node**: Entry point of the workflow
  - **Task Node**: Manual tasks with assignees and due dates
  - **Approval Node**: Approval steps with configurable approver roles
  - **Automated Step Node**: Automated actions with parameter configuration
  - **End Node**: Workflow completion point
- **Canvas Features**:
  - Drag nodes from sidebar onto canvas
  - Connect nodes using edges
  - Select nodes to configure them
  - Delete nodes/edges
  - Prevent invalid structures (e.g., only one Start node allowed)
  - Minimap for navigation
  - Background grid and controls

### 3. Node Configuration Forms
When a node is selected, a right-side panel displays configuration options:

- **Start Node**: Title and optional metadata key-value pairs
- **Task Node**: Title, description, assignee, due date, and custom fields
- **Approval Node**: Title, approver role (Manager, HRBP, Director, etc.), and auto-approve threshold
- **Automated Step Node**: Title, action selection from mock API, and dynamic parameter fields
- **End Node**: End message and summary flag toggle

### 4. Mock API Layer (MSW)
Mock Service Worker (MSW) provides lightweight fake APIs for:
- `GET /api/automations`: Returns available automation actions (e.g., Send Email, Generate Document)
- `POST /api/simulate`: Simulates workflow execution with step-by-step logs

### 5. Workflow Simulation
- Serializes the entire React Flow graph
- Validates workflow structure
- Sends JSON to simulation API
- Displays execution steps visually with status indicators

## 📁 Project Structure

```
src/
  components/
    layout/          # Main layout components
      MainLayout.tsx
      DashboardLayout.tsx
      LeftNavigation.tsx
      NodeSidebar.tsx
      NodeConfigPanel.tsx
    dashboard/       # Dashboard components
      DashboardView.tsx
    canvas/          # React Flow canvas and nodes
      WorkflowCanvas.tsx
      WorkflowHeader.tsx
      nodes/         # Custom node components
        StartNode.tsx
        TaskNode.tsx
        ApprovalNode.tsx
        AutomatedStepNode.tsx
        EndNode.tsx
        ErrorIndicator.tsx
    nodeForms/       # Node configuration forms
      StartNodeForm.tsx
      TaskNodeForm.tsx
      ApprovalNodeForm.tsx
      AutomatedStepNodeForm.tsx
      EndNodeForm.tsx
    simulation/      # Simulation panel
      SimulationPanel.tsx
  store/             # Zustand state management
    workflowStore.ts
    historyStore.ts  # Undo/Redo history
  hooks/             # Custom React hooks
    useWorkflowActions.ts
  api/               # API client
    apiClient.ts
    mockApi.ts
  mocks/             # MSW mock handlers
    handlers.ts
    browser.ts
  types/             # TypeScript type definitions
    workflow.ts
  utils/             # Utility functions
    serializer.ts
    validator.ts
    workflowExport.ts
    nodeTemplates.ts
  config/            # Configuration files
    nodeTypes.ts
  images/            # Static images
    logo.png.jpg
  index.css          # TailwindCSS styles
  main.tsx           # Application entry point
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Flow 11+** - Workflow diagram library
- **Zustand** - State management
- **TailwindCSS** - Styling
- **MSW (Mock Service Worker)** - API mocking for development

## 📦 Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎯 Usage

### Creating a Workflow

1. **Add Nodes**: Drag node types from the left sidebar onto the canvas
2. **Connect Nodes**: Click and drag from a node's output handle to another node's input handle
3. **Configure Nodes**: Click on any node to open the configuration panel on the right
4. **Delete Nodes**: Click on a node to select it, then press `Delete` or `Backspace` to remove it

### Running a Simulation

1. **Build your workflow** with at least one Start node and one End node
2. **Navigate to "Workflows"** in the left sidebar
3. **Click "Run Simulation"** in the simulation panel at the bottom
4. **View execution logs** showing each step's status (pending, running, completed, failed)

### Bonus Features

- **Undo/Redo**: Press `Ctrl+Z` to undo and `Ctrl+Y` to redo changes
- **Export/Import**: Export workflows as JSON and import them back
- **Node Templates**: Quick-insert pre-configured nodes from the Templates menu
- **Auto Layout**: Automatically arrange nodes in a hierarchical layout
- **Visual Validation**: Nodes with errors are highlighted with red borders and error badges

### Workflow Validation

The system automatically validates:
- At least one Start node exists
- Only one Start node is allowed
- At least one End node exists
- All nodes are connected (except Start/End nodes)
- Required fields are filled (e.g., Task nodes need title and assignee)

## 🏗️ Architecture

### State Management
- **Zustand Store** (`workflowStore.ts`): Centralized state for nodes, edges, and selected node
- **History Store** (`historyStore.ts`): Manages undo/redo history for workflow changes
- **Actions**: Add/delete nodes, update node data, select nodes, manage connections

### Node System
- **Custom Node Components**: Each node type has its own React component with custom styling
- **Node Forms**: Separate form components for configuring each node type
- **Type Safety**: Full TypeScript support with discriminated unions for node data

### API Layer
- **MSW Handlers** (`mocks/handlers.ts`): Mock API endpoints using Mock Service Worker
- **API Client** (`api/apiClient.ts`): Centralized API client for making requests
- **Automations**: Returns available automation actions (Send Email, Generate Document, etc.)
- **Simulation**: Executes workflow and returns step-by-step execution log with status tracking

### Utilities
- **Serializer** (`serializer.ts`): Converts React Flow graph to API payload format
- **Validator** (`validator.ts`): Validates workflow structure, detects cycles, and validates node data
- **Workflow Export** (`workflowExport.ts`): Handles exporting and importing workflows as JSON
- **Node Templates** (`nodeTemplates.ts`): Pre-configured node templates for quick insertion

## 🎨 Design Decisions

1. **React Flow**: Chosen for its robust diagramming capabilities and active community
2. **Zustand**: Lightweight state management without boilerplate
3. **TypeScript**: Full type safety for complex node data structures
4. **TailwindCSS**: Rapid UI development with utility classes
5. **Modular Architecture**: Separated concerns for maintainability and scalability

## 🔧 Configuration

### Path Aliases
The project uses `@/` as an alias for the `src/` directory. This is configured in:
- `vite.config.ts` - Build tool configuration
- `tsconfig.json` - TypeScript path mapping

### Node Types
Node types are registered in `src/config/nodeTypes.ts`. To add a new node type:
1. Create the node component in `src/components/canvas/nodes/`
2. Create the form component in `src/components/nodeForms/`
3. Add the type to `src/types/workflow.ts`
4. Register in `src/config/nodeTypes.ts`
5. Update the store's `createDefaultNodeData` function

## ✅ Implemented Features

- ✅ Undo/Redo functionality (Ctrl+Z / Ctrl+Y)
- ✅ Node templates for quick insertion
- ✅ Export/Import workflow JSON
- ✅ Auto-layout algorithms
- ✅ Visual validation errors on nodes
- ✅ Dashboard with navigation
- ✅ MSW integration for API mocking

## 🚧 Future Enhancements

Potential features to add:
- Workflow versioning
- Real-time collaboration
- Integration with actual HR systems
- Workflow analytics and reporting
- Custom node types
- Workflow sharing and templates library

## 📝 License

This project is provided as-is for demonstration purposes.

## 🤝 Contributing

This is a complete project template. Feel free to extend it with additional features or integrations.

---

**Built with ❤️ using React, React Flow, and TypeScript**

