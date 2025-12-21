import { assets } from "@/Asset/assets";
import Sidebar from "@/Components/adminComponents/Sidebar";
import Image from "next/image";
import { ToastContainer, toast } from 'react-toastify';
import AppContextProvider from "@/Context/AppContext"; 

export default function Layout({children}){
return (
    <>
      <div className="flex">
             <ToastContainer theme="dark"/>
            <Sidebar/>
            <div className="flex flex-col w-full ">
                <div className="flex items-center justify-between w-full py-3 max-h-[60px] px-12 border-b border-black">
                  <h3 className="font-medium ">Admin Panel</h3>
                    <Image src={assets.profile_icon} alt="" width={40}/>
                </div>
                <AppContextProvider>

                {children}
                </AppContextProvider>

            </div>
      </div>
      
    </>
)
}