import { io, Socket } from 'socket.io-client'

class SocketService {
  private socket: Socket | null = null

  connect(token: string) {
    this.socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5500', {
      auth: { token },
      transports: ['websocket'],
    })

    this.socket.on('connect', () => {
      console.log('Connected to Socket.io')
    })

    this.socket.on('disconnect', () => {
      console.log('Disconnected from Socket.io')
    })

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error)
    })
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  subscribeToMatch(matchId: string, callback: (data: any) => void) {
    if (this.socket) {
      this.socket.emit('join-match', matchId)
      this.socket.on(`match-update-${matchId}`, callback)
    }
  }

  unsubscribeFromMatch(matchId: string) {
    if (this.socket) {
      this.socket.emit('leave-match', matchId)
      this.socket.off(`match-update-${matchId}`)
    }
  }

  subscribeToKicks(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('new-kick', callback)
    }
  }

  subscribeToPredictions(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('new-prediction', callback)
    }
  }

  emitKick(kickData: any) {
    if (this.socket) {
      this.socket.emit('create-kick', kickData)
    }
  }

  emitPrediction(predictionData: any) {
    if (this.socket) {
      this.socket.emit('create-prediction', predictionData)
    }
  }

  isConnected(): boolean {
    return this.socket?.connected || false
  }
}

export const socketService = new SocketService() 