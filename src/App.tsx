import {useState} from "react";
import Button from "./components/Button";
import DropdownMenu from "./components/DropdownMenu";
import EmptyData from "./components/EmptyData.tsx";
import Collapse from "./components/Collapse";
import Tabs from "./components/Tabs";
import useNotification from "./hooks/useNotification";
import Notifications from "./components/Notifications";
import LoadingSpinner from "./components/LoadingSpinner";
import Drawer from "./components/Drawer";
import Modal from "./components/Modal.tsx";
import Form from "./components/Form.tsx";

const collapseList: Record<string, string>[] = [
    { header: "Header 1", text: "Some sentences for header 1" },
    { header: "Header 2", text: "Some sentences for header 2" },
    { header: "Header 3", text: "Some sentences for header 3" },
];

const tabs:  Record<string, string>[] = [
    { name: "Tab 1", text: "Content of Tab 1" },
    { name: "Tab 2", text: "Content of Tab 2" },
    { name: "Tab 3", text: "Content of Tab 3" },
];


function App() {
    const { notifications, addNotification} : {notifications: Record<string, string>[], addNotification: (a: string, b: string) => void} = useNotification();
    const [count, setCount] = useState(0);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);


    return (
      <div className='relative'>
        <div className='w-50 h-50 flex flex-wrap justify-center items-center mx-auto'>
          <Button type='link' size='large' onClick={()=> {
              addNotification("warning", `Notification title is missing${count}`)
              setCount(count + 1)
          }}/>
            <Button type='primary' size='large' label='Open Drawer' onClick={()=> setIsDrawerOpen(true)}/>
            <Button size='large' label='Open Modal' onClick={() => setIsModalOpen(true)} />
        </div>
        <div className='w-50 h-50 flex flex-wrap justify-center items-center mx-auto'>
          <DropdownMenu placement="top" trigger='click'/>
        </div>
          <EmptyData label="Empty Data" />
          <Collapse collapseList={collapseList} />
          <Tabs tabs={tabs} activeTab='2'/>
          <LoadingSpinner/>
          <Notifications notifications={notifications}/>

          <Drawer isOpen={isDrawerOpen} width='600px' setIsOpen={setIsDrawerOpen}/>
          <Modal isOpen={isModalOpen} setIsOpen={setIsModalOpen} title='Basic Modal' content='Smth info about this action'/>
          <Form/>
      </div>

  )
}

export default App
