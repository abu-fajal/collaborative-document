"use client"

import { Badge } from "@/components/ui/badge"
import { Users, Wifi, WifiOff } from "lucide-react"

interface CollaborationIndicatorProps {
  activeUsers: string[]
  isConnected: boolean
}

export default function CollaborationIndicator({ activeUsers, isConnected }: CollaborationIndicatorProps) {
  const userCount = activeUsers.length

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {isConnected ? <Wifi className="h-4 w-4 text-green-600" /> : <WifiOff className="h-4 w-4 text-red-600" />}
        <Badge variant={isConnected ? "default" : "destructive"} className="text-xs">
          {isConnected ? "Connected" : "Disconnected"}
        </Badge>
      </div>

      <div className="flex items-center gap-1">
        <Users className="h-4 w-4 text-gray-600" />
        <Badge variant="secondary" className="text-xs">
          {userCount} {userCount === 1 ? "user" : "users"}
        </Badge>
      </div>
    </div>
  )
}
