"use client"

import { useState, useEffect } from "react"
import { motion } from "motion/react"
import { User, Mail, Lock, Trash2, Download, Play, Pause, Edit3, Settings, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { supabase } from "@/lib/supabase"

import { useLanguage } from "@/components/language-provider"

export default function AccountPage() {
  const { t } = useLanguage()
  const [isMounted, setIsMounted] = useState(false)
  
  // Mock user data since auth is removed
  const [user, setUser] = useState<{ uid: string; username: string; email: string } | null>({
    uid: "mock-uid",
    username: "Guest User",
    email: "guest@example.com"
  })
  const [works, setWorks] = useState<any[]>([])
  const [isDeleteAccountOpen, setIsDeleteAccountOpen] = useState(false)
  const [isDeleteWorkOpen, setIsDeleteWorkOpen] = useState(false)
  const [workToDelete, setWorkToDelete] = useState<string | null>(null)
  
  const [password, setPassword] = useState("")
  const [newUsername, setNewUsername] = useState("Guest User")
  const [isUpdating, setIsUpdating] = useState(false)
  const [updateError, setUpdateError] = useState("")
  const [updateSuccess, setUpdateSuccess] = useState("")

  const [playingId, setPlayingId] = useState<string | null>(null)
  const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return;

    const fetchWorks = async () => {
      try {
        // Fetch works for mock user
        const { data: worksData, error: worksError } = await supabase
          .from('works')
          .select('*')
          .eq('uid', 'mock-uid')
          .order('created_at', { ascending: false })
          
        if (!worksError && worksData) {
          setWorks(worksData)
        }
      } catch (e) {
        console.error("Failed to fetch works", e)
      }
    }

    fetchWorks()
  }, [isMounted])

  const handleUpdateProfile = async () => {
    if (!user) return
    setIsUpdating(true)
    setUpdateError("")
    setUpdateSuccess("")

    try {
      // Mock update logic
      await new Promise(resolve => setTimeout(resolve, 1000))
      setUser({ ...user, username: newUsername })
      setUpdateSuccess(t("account.profile_updated"))
    } catch (err: any) {
      console.error("Update error:", err)
      setUpdateError(err.message || t("account.failed_update"))
    } finally {
      setIsUpdating(false)
    }
  }

  const handleDeleteAccount = async () => {
    if (!user) return
    try {
      // Mock delete logic
      await new Promise(resolve => setTimeout(resolve, 1000))
      window.location.href = "/"
    } catch (err: any) {
      console.error("Delete account error:", err)
      alert(t("account.failed_delete"))
    }
  }

  const handleDeleteWork = async () => {
    if (workToDelete) {
      try {
        const { error } = await supabase.from('works').delete().eq('id', workToDelete)
        if (error) throw error
        const updatedWorks = works.filter((w) => w.id !== workToDelete)
        setWorks(updatedWorks)
        setIsDeleteWorkOpen(false)
        setWorkToDelete(null)
      } catch (err) {
        console.error("Delete work error:", err)
        alert(t("account.failed_delete_work"))
      }
    }
  }

  const handlePlayPause = (work: any) => {
    if (playingId === work.id) {
      if (audioElement) {
        audioElement.pause()
        setPlayingId(null)
      }
    } else {
      if (audioElement) {
        audioElement.pause()
      }
      const newAudio = new Audio(work.audioUrl)
      newAudio.play()
      newAudio.onended = () => setPlayingId(null)
      setAudioElement(newAudio)
      setPlayingId(work.id)
    }
  }

  const handleDownload = (work: any) => {
    const a = document.createElement("a")
    a.href = work.audioUrl
    a.download = `${work.name}.wav`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const handleEdit = (work: any) => {
    window.location.href = `/create?prompt=${encodeURIComponent(work.name)}`
  }

  if (!isMounted) return null

  if (!user) return null

  return (
    <div className="container mx-auto py-12 px-4 max-w-5xl space-y-16">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">{t("account.title")}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Account Settings */}
        <div className="md:col-span-1 space-y-8">
          <div className="flex items-center gap-3 border-b pb-4">
            <Settings className="w-6 h-6 text-cyan-500" />
            <h2 className="text-2xl font-semibold">{t("account.profile_info")}</h2>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>{t("account.username")}</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  value={newUsername} 
                  onChange={(e) => setNewUsername(e.target.value)} 
                  className="pl-10" 
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>{t("account.email")}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input value={user.email} disabled className="pl-10 bg-muted/50" />
              </div>
            </div>

            <div className="space-y-2">
              <Label>{t("account.new_password")}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                <Input 
                  type="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  placeholder={t("account.password_placeholder")}
                  className="pl-10" 
                />
              </div>
              
              {updateError && <p className="text-sm text-red-500 mt-2">{updateError}</p>}
              {updateSuccess && <p className="text-sm text-green-500 mt-2">{updateSuccess}</p>}
              
              <Button onClick={handleUpdateProfile} disabled={isUpdating} variant="outline" className="w-full mt-4">
                {isUpdating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {t("account.save_changes")}
              </Button>
            </div>

            <div className="pt-6 border-t">
              <Button 
                variant="destructive" 
                className="w-full"
                onClick={() => setIsDeleteAccountOpen(true)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                {t("account.delete_account")}
              </Button>
            </div>
          </div>
        </div>

        {/* My Works */}
        <div className="md:col-span-2 space-y-8" id="works">
          <div className="flex items-center gap-3 border-b pb-4">
            <h2 className="text-2xl font-semibold">{t("account.your_works")}</h2>
          </div>

          <div className="space-y-4">
            {works.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground bg-muted/20 rounded-xl border border-dashed">
                {t("account.no_works")}
              </div>
            ) : (
              works.map((work) => (
                <motion.div 
                  key={work.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-between p-4 rounded-xl border bg-card hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="rounded-full h-12 w-12"
                      onClick={() => handlePlayPause(work)}
                    >
                      {playingId === work.id ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
                    </Button>
                    <div>
                      <h3 className="font-semibold text-lg">{work.name}</h3>
                      <p className="text-sm text-muted-foreground">{work.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost" onClick={() => handleDownload(work)} title={t("account.download")}>
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button size="icon" variant="ghost" onClick={() => handleEdit(work)} title={t("account.reuse")}>
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                      onClick={() => {
                        setWorkToDelete(work.id)
                        setIsDeleteWorkOpen(true)
                      }}
                      title={t("account.delete_work")}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Delete Account Dialog */}
      <Dialog open={isDeleteAccountOpen} onOpenChange={setIsDeleteAccountOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("account.delete_confirm_title")}</DialogTitle>
            <DialogDescription>
              {t("account.delete_confirm_desc")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteAccountOpen(false)}>
              {t("account.cancel")}
            </Button>
            <Button variant="destructive" onClick={handleDeleteAccount}>
              {t("account.delete_account")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Work Dialog */}
      <Dialog open={isDeleteWorkOpen} onOpenChange={setIsDeleteWorkOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("account.delete_work_title")}</DialogTitle>
            <DialogDescription>
              {t("account.delete_work_desc")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteWorkOpen(false)}>
              {t("account.cancel")}
            </Button>
            <Button variant="destructive" onClick={handleDeleteWork}>
              {t("account.delete_work")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
