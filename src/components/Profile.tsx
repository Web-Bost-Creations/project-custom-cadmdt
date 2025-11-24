"use client";

import { useUser } from "@clerk/nextjs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, User } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useEffect, useState } from "react";

export default function Profile() {
  const { user, isLoaded } = useUser();
  const sync = useMutation(api.functions.users.syncCurrentUser);
  const [discordID, setDiscordID] = useState<string | undefined>();
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!isLoaded || !user) {
    return null;
  }

  useEffect(() => {
    if (!isLoaded || !user) return;
    const accounts = (user as any).externalAccounts || [];
    const discord = accounts.find((a: any) => a?.provider.includes("discord"));
    const discordId =
      (discord as any)?.providerUserId
      undefined;
    if (discordId) {
      setDiscordID(discordId);
      sync({ discordId }).catch(() => {});
    }
  }, [isLoaded, user, sync]);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return "U";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Card className="border-2">
      <CardContent className="pt-6">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="h-24 w-24 border-4 border-background shadow-lg">
            <AvatarImage 
              src={user.imageUrl || undefined} 
              alt={user.fullName || 'User profile'}
            />
            <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
              {getInitials(user.fullName)}
            </AvatarFallback>
          </Avatar>
          
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight">
              {user.fullName || "User"}
            </h2>
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
              <User className="h-3 w-3" />
              {user.emailAddresses[0].emailAddress}
            </p>
          </div>
          
          <Separator className="my-2" />
          
          <div className="w-full space-y-2 text-sm">
            {user.username && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Username:</span>
                <span className="font-medium">{user.username}</span>
              </div>
            )}
            {discordID && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Discord ID:</span>
                <span className="font-medium">{discordID}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}