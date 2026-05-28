"use client";

import useStore from "@/lib/hooks";
import { useUserInfoStore } from "@/store/user-store";
import { Lock } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VisualizeCard from "@/components/visualize-card";
import VisualizeLocation from "@/components/visualize-location";
import VisualizeCategory from "@/components/visualize-category";
import VisualizeRemain from "@/components/visualize-remain";

export default function Home() {
  const userInfo = useStore(useUserInfoStore, (state) => state.userInfo);

  return (
    <main className="container p-8">
      <div className="flex-1 rounded-xl bg-card">
        <h1 className="text-2xl font-bold tracking-tight">
          <div className="text-3xl font-bold tracking-tight">
            {userInfo ? (
              <>Welcome back, {userInfo.fullName} 😊!</>
            ) : (
              <p className="flex items-center gap-x-2">
                <Lock /> Oops! Looks like you are not logged in.
              </p>
            )}
          </div>
        </h1>
        <h3 className="mt-2 text-lg text-muted-foreground">
          You may find some useful visualization below!
        </h3>
        <Tabs defaultValue="location" className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="location">NG Location View</TabsTrigger>
            <TabsTrigger value="category">NG Category View</TabsTrigger>
            <TabsTrigger value="remain">Remain Q'ty View</TabsTrigger>
            {/* <TabsTrigger value="ppm">PPM By Cause</TabsTrigger> */}
            <TabsTrigger value="investigate">Investigate By Person</TabsTrigger>
          </TabsList>
          <TabsContent value="location">
            <VisualizeCard>
              <VisualizeLocation />
            </VisualizeCard>
          </TabsContent>
          <TabsContent value="category">
            <VisualizeCard>
              <VisualizeCategory />
            </VisualizeCard>
          </TabsContent>
          <TabsContent value="remain">
            <VisualizeCard>
              <VisualizeRemain />
            </VisualizeCard>
          </TabsContent>
          {/* <TabsContent value="ppm">
            <VisualizeCard>Under construction...</VisualizeCard>
          </TabsContent> */}
          <TabsContent value="investigate">
            <VisualizeCard>Under construction...</VisualizeCard>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
