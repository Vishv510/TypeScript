import './App.css'
import ParentTodos from './components/5/ParentTodoList';
import Accordion from './components/Accordion';
import AddTask from './components/AddTask';
import BioComponent from './components/BioComponent'
import ConditionalRend from './components/ConditionalRendering';
import EditTool from './components/EditorToolbar';
import ImageFetch from './components/ImageFetch';
import ParentClock from './components/ParentClock';
import PersonForm from './components/PersonForm';
import ProfileCard from './components/ProfileCard'
import VideoComponent from './components/RenderVideo';
import RequestTracker from './components/RequestTracker';
import RenderList from './components/ScientistList';
import NavigationSystem from './components/SimpleNavigation';
import TaskList from './components/TaskList';
import TasksProvider from './components/TasksContext';
import TodoList from './components/TodoList';

function App() {
  const user1 = {name : "user1", profileImg: "https://static.vecteezy.com/system/resources/previews/009/952/572/original/male-profile-picture-vector.jpg", fullName: "User1 Fullname", follower: 234, following:100};
  const user2 = {name : "user1", profileImg: "https://image.lexica.art/full_jpg/8f87cbeb-233e-42b7-9822-241444d591b1", fullName: "User2 Fullname", follower: 345, following:1000};

  return (
    <>
      <div>
            1.1 Your First Component & Component Architecture 
          <ProfileCard />
          <br />
      </div>

      <div>
        1.2 JSX: Syntax and JavaScript Integration
        <BioComponent />
        <br />
      </div>

      <div>
         1.3 Props: Passing Data to Components
        <ProfileCard person={user1}/>
        <ProfileCard person={user2}/>
        <br />
      </div>

      <div>
        1.4 Conditional Rendering
        <ConditionalRend name="Vishv" isPacked={true}/>
        <br />
      </div>

      <div>
        1.5 Rendering Lists and the key Prop
        <RenderList />
      </div>

      <div>
        2.1 Responding to Events
        <EditTool />
        <br />
      </div>

      <div>
        2.2 State: A Component's Memory (useState)
        <ImageFetch />
        <br />
      </div>

      <div>
        2.3 & 2.4 State as a Snapshot
        <RequestTracker />
        <br />
      </div>

      <div>
        2.5 Managing Complex State 
        <PersonForm />
        <br />
      </div>

      <div>
        3.1 Lifting State Up
        <Accordion />
        <br />
      </div>

      <div>
        3.2 & 3.3 useReducer
        <TodoList />
        <br />
      </div>

      <div>
        3.4 & 3.5 Context + useReducer
        <TasksProvider>
          <AddTask />
          <TaskList />
        </TasksProvider>
      </div>

      <div>
        4.1 Refs: Accessing value and the DOM
        <VideoComponent />
        <br />
      </div>

      <div>
        4.2 /4.3 Effect and Their Lifecycle
        <ParentClock />
        <br />
      </div>

      <div>
        4.4 Custom Hooks: Reusing Stateful Logic
        <NavigationSystem />
        <br />
      </div>

      <div>
      5.1 -5.4 memo, useMemo, and useCallback
        <ParentTodos />
      </div>
    </>
  )
}

export default App
