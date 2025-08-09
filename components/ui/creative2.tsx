"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Award, Bell, BookOpen, Bookmark, Brush, Calendar, Camera, ChevronDown, Cloud, Code, Crown, Download, FileText, Grid, Heart, Home, ImageIcon, Layers, LayoutGrid, Lightbulb, Menu, MessageSquare, Palette, PanelLeft, Play, Plus, Search, Settings, Share2, Sparkles, Star, Trash, TrendingUp, Users, Video, Wand2, Clock, Eye, Archive, ArrowUpDown, MoreHorizontal, Type, CuboidIcon, X, Music, MapPin, Ticket, Mic, Upload, Save, ArrowLeft, DollarSign, Edit, Copy, Trash2 } from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

// Estilos globales para mejorar el centrado y aspecto de los SVGs
if (typeof document !== 'undefined') {
    const styleElement = document.createElement('style');
    styleElement.textContent = `
    [data-svg-container] svg {
      width: 100% !important;
      height: 100% !important;
      max-width: 100% !important;
      max-height: 100% !important;
      object-fit: contain !important;
      display: block !important;
    }
    
    [data-svg-container] {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }
  `;
    document.head.appendChild(styleElement);
}

// Tipos
interface SVGData {
    id: string
    name: string
    svgContent: string
}

// Sample data for apps
const apps = [
    {
        name: "PixelMaster",
        icon: <ImageIcon className="text-violet-500" />,
        description: "Advanced image editing and composition",
        category: "Creative",
        recent: true,
        new: false,
        progress: 100,
    },
    {
        name: "VectorPro",
        icon: <Brush className="text-orange-500" />,
        description: "Professional vector graphics creation",
        category: "Creative",
        recent: true,
        new: false,
        progress: 100,
    },
    {
        name: "VideoStudio",
        icon: <Video className="text-pink-500" />,
        description: "Cinematic video editing and production",
        category: "Video",
        recent: true,
        new: false,
        progress: 100,
    },
    {
        name: "MotionFX",
        icon: <Sparkles className="text-blue-500" />,
        description: "Stunning visual effects and animations",
        category: "Video",
        recent: false,
        new: false,
        progress: 100,
    },
    {
        name: "PageCraft",
        icon: <Layers className="text-red-500" />,
        description: "Professional page design and layout",
        category: "Creative",
        recent: false,
        new: false,
        progress: 100,
    },
    {
        name: "UXFlow",
        icon: <LayoutGrid className="text-fuchsia-500" />,
        description: "Intuitive user experience design",
        category: "Design",
        recent: false,
        new: true,
        progress: 85,
    },
    {
        name: "PhotoLab",
        icon: <Camera className="text-teal-500" />,
        description: "Advanced photo editing and organization",
        category: "Photography",
        recent: false,
        new: false,
        progress: 100,
    },
    {
        name: "DocMaster",
        icon: <FileText className="text-red-600" />,
        description: "Document editing and management",
        category: "Document",
        recent: false,
        new: false,
        progress: 100,
    },
    {
        name: "WebCanvas",
        icon: <Code className="text-emerald-500" />,
        description: "Web design and development",
        category: "Web",
        recent: false,
        new: true,
        progress: 70,
    },
    {
        name: "3DStudio",
        icon: <CuboidIcon className="text-indigo-500" />,
        description: "3D modeling and rendering",
        category: "3D",
        recent: false,
        new: true,
        progress: 60,
    },
    {
        name: "FontForge",
        icon: <Type className="text-amber-500" />,
        description: "Typography and font creation",
        category: "Typography",
        recent: false,
        new: false,
        progress: 100,
    },
    {
        name: "ColorPalette",
        icon: <Palette className="text-purple-500" />,
        description: "Color scheme creation and management",
        category: "Design",
        recent: false,
        new: false,
        progress: 100,
    },
]

// Sample data for recent files
const recentFiles = [
    {
        name: "Brand Redesign.pxm",
        app: "PixelMaster",
        modified: "2 hours ago",
        icon: <ImageIcon className="text-violet-500" />,
        shared: true,
        size: "24.5 MB",
        collaborators: 3,
    },
    {
        name: "Company Logo.vec",
        app: "VectorPro",
        modified: "Yesterday",
        icon: <Brush className="text-orange-500" />,
        shared: true,
        size: "8.2 MB",
        collaborators: 2,
    },
    {
        name: "Product Launch Video.vid",
        app: "VideoStudio",
        modified: "3 days ago",
        icon: <Video className="text-pink-500" />,
        shared: false,
        size: "1.2 GB",
        collaborators: 0,
    },
    {
        name: "UI Animation.mfx",
        app: "MotionFX",
        modified: "Last week",
        icon: <Sparkles className="text-blue-500" />,
        shared: true,
        size: "345 MB",
        collaborators: 4,
    },
    {
        name: "Magazine Layout.pgc",
        app: "PageCraft",
        modified: "2 weeks ago",
        icon: <Layers className="text-red-500" />,
        shared: false,
        size: "42.8 MB",
        collaborators: 0,
    },
    {
        name: "Mobile App Design.uxf",
        app: "UXFlow",
        modified: "3 weeks ago",
        icon: <LayoutGrid className="text-fuchsia-500" />,
        shared: true,
        size: "18.3 MB",
        collaborators: 5,
    },
    {
        name: "Product Photography.phl",
        app: "PhotoLab",
        modified: "3 weeks ago",
        icon: <Camera className="text-teal-500" />,
        shared: false,
        size: "156 MB",
        collaborators: 0,
    },
]

// Sample data for projects
const projects = [
    {
        name: "Website Redesign",
        description: "Complete overhaul of company website",
        progress: 75,
        dueDate: "June 15, 2025",
        members: 4,
        files: 23,
    },
    {
        name: "Mobile App Launch",
        description: "Design and assets for new mobile application",
        progress: 60,
        dueDate: "July 30, 2025",
        members: 6,
        files: 42,
    },
    {
        name: "Brand Identity",
        description: "New brand guidelines and assets",
        progress: 90,
        dueDate: "May 25, 2025",
        members: 3,
        files: 18,
    },
    {
        name: "Marketing Campaign",
        description: "Summer promotion materials",
        progress: 40,
        dueDate: "August 10, 2025",
        members: 5,
        files: 31,
    },
]

// Sample data for tutorials
const tutorials = [
    {
        title: "Mastering Digital Illustration",
        description: "Learn advanced techniques for creating stunning digital art",
        duration: "1h 45m",
        level: "Advanced",
        instructor: "Sarah Chen",
        category: "Illustration",
        views: "24K",
    },
    {
        title: "UI/UX Design Fundamentals",
        description: "Essential principles for creating intuitive user interfaces",
        duration: "2h 20m",
        level: "Intermediate",
        instructor: "Michael Rodriguez",
        category: "Design",
        views: "56K",
    },
    {
        title: "Video Editing Masterclass",
        description: "Professional techniques for cinematic video editing",
        duration: "3h 10m",
        level: "Advanced",
        instructor: "James Wilson",
        category: "Video",
        views: "32K",
    },
    {
        title: "Typography Essentials",
        description: "Create beautiful and effective typography for any project",
        duration: "1h 30m",
        level: "Beginner",
        instructor: "Emma Thompson",
        category: "Typography",
        views: "18K",
    },
    {
        title: "Color Theory for Designers",
        description: "Understanding color relationships and psychology",
        duration: "2h 05m",
        level: "Intermediate",
        instructor: "David Kim",
        category: "Design",
        views: "41K",
    },
]

// Sample data for community posts
const communityPosts = [
    {
        title: "Minimalist Logo Design",
        author: "Alex Morgan",
        likes: 342,
        comments: 28,
        image: "/placeholder.svg?height=300&width=400",
        time: "2 days ago",
    },
    {
        title: "3D Character Concept",
        author: "Priya Sharma",
        likes: 518,
        comments: 47,
        image: "/placeholder.svg?height=300&width=400",
        time: "1 week ago",
    },
    {
        title: "UI Dashboard Redesign",
        author: "Thomas Wright",
        likes: 276,
        comments: 32,
        image: "/placeholder.svg?height=300&width=400",
        time: "3 days ago",
    },
    {
        title: "Product Photography Setup",
        author: "Olivia Chen",
        likes: 189,
        comments: 15,
        image: "/placeholder.svg?height=300&width=400",
        time: "5 days ago",
    },
]

// Sample data for concerts/events
const concerts = [
    {
        id: 1,
        title: "Rock en el Parque 2025",
        artist: "Los Rockeros",
        venue: "Estadio Nacional",
        date: "2025-07-15",
        time: "20:00",
        price: "$45.000",
        image: "/rock-concert-stage.png",
        status: "on-sale",
        ticketsSold: 1250,
        totalTickets: 5000,
        genre: "Rock",
        description: "El evento de rock más esperado del año con Los Rockeros en vivo",
    },
    {
        id: 2,
        title: "Noche de Jazz",
        artist: "María González Quartet",
        venue: "Teatro Colón",
        date: "2025-06-20",
        time: "21:30",
        price: "$35.000",
        image: "/placeholder-4kkb3.png",
        status: "on-sale",
        ticketsSold: 180,
        totalTickets: 300,
        genre: "Jazz",
        description: "Una noche íntima con el mejor jazz de la ciudad",
    },
    {
        id: 3,
        title: "Festival Electrónico",
        artist: "DJ Cosmic & Friends",
        venue: "Club Nocturno",
        date: "2025-08-10",
        time: "22:00",
        price: "$25.000",
        image: "/placeholder-7gusi.png",
        status: "sold-out",
        ticketsSold: 800,
        totalTickets: 800,
        genre: "Electrónica",
        description: "La mejor música electrónica con DJs internacionales",
    },
    {
        id: 4,
        title: "Concierto Acústico",
        artist: "Ana Sofía",
        venue: "Café Cultural",
        date: "2025-06-05",
        time: "19:00",
        price: "$20.000",
        image: "/intimate-acoustic-concert.png",
        status: "on-sale",
        ticketsSold: 45,
        totalTickets: 80,
        genre: "Acústico",
        description: "Una experiencia musical íntima y personal",
    },
];

// Sample data for tickets
const tickets = [
    {
        id: 1,
        eventTitle: "Rock en el Parque 2025",
        ticketType: "VIP",
        price: "$75.000",
        quantity: 50,
        sold: 35,
        status: "active",
        date: "2025-07-15",
    },
    {
        id: 2,
        eventTitle: "Rock en el Parque 2025",
        ticketType: "General",
        price: "$45.000",
        quantity: 4950,
        sold: 1215,
        status: "active",
        date: "2025-07-15",
    },
    {
        id: 3,
        eventTitle: "Noche de Jazz",
        ticketType: "Mesa VIP",
        price: "$50.000",
        quantity: 20,
        sold: 12,
        status: "active",
        date: "2025-06-20",
    },
    {
        id: 4,
        eventTitle: "Noche de Jazz",
        ticketType: "General",
        price: "$35.000",
        quantity: 280,
        sold: 168,
        status: "active",
        date: "2025-06-20",
    },
    {
        id: 5,
        eventTitle: "Festival Electrónico",
        ticketType: "Early Bird",
        price: "$20.000",
        quantity: 200,
        sold: 200,
        status: "sold-out",
        date: "2025-08-10",
    },
    {
        id: 6,
        eventTitle: "Festival Electrónico",
        ticketType: "General",
        price: "$25.000",
        quantity: 600,
        sold: 600,
        status: "sold-out",
        date: "2025-08-10",
    },
    {
        id: 7,
        eventTitle: "Concierto Acústico",
        ticketType: "General",
        price: "$20.000",
        quantity: 80,
        sold: 45,
        status: "active",
        date: "2025-06-05",
    },
];

// Sample data for sidebar navigation
const sidebarItems = [
    {
        title: "Home",
        icon: <Home />,
        isActive: true,
    },
    {
        title: "Apps",
        icon: <Grid />,
        badge: "2",
        items: [
            { title: "All Apps", url: "#" },
            { title: "Recent", url: "#" },
            { title: "Updates", url: "#", badge: "2" },
            { title: "Installed", url: "#" },
        ],
    },
    {
        title: "Files",
        icon: <FileText />,
        items: [
            { title: "Recent", url: "#" },
            { title: "Shared with me", url: "#", badge: "3" },
            { title: "Favorites", url: "#" },
            { title: "Trash", url: "#" },
        ],
    },
    {
        title: "Projects",
        icon: <Layers />,
        badge: "4",
        items: [
            { title: "Active Projects", url: "#", badge: "4" },
            { title: "Archived", url: "#" },
            { title: "Templates", url: "#" },
        ],
    },
    {
        title: "Learn",
        icon: <BookOpen />,
        items: [
            { title: "Tutorials", url: "#" },
            { title: "Courses", url: "#" },
            { title: "Webinars", url: "#" },
            { title: "Resources", url: "#" },
        ],
    },
    {
        title: "Community",
        icon: <Users />,
        items: [
            { title: "Explore", url: "#" },
            { title: "Following", url: "#" },
            { title: "Challenges", url: "#" },
            { title: "Events", url: "#" },
        ],
    },
    {
        title: "Eventos",
        icon: <Calendar />,
        badge: "4",
        items: [
            { title: "Ver Todos", url: "#", action: "view-all" },
        ],
        recentEvents: concerts.slice(0, 3), // Los últimos 3 eventos
    },
    {
        title: "Tickets",
        icon: <Ticket />,
        badge: "12",
        items: [
            { title: "Gestión de Tickets", url: "#", action: "tickets" },
            { title: "Ventas", url: "#" },
            { title: "Reportes", url: "#" },
        ],
    },
    {
        title: "Resources",
        icon: <Bookmark />,
        items: [
            { title: "Stock Photos", url: "#" },
            { title: "Fonts", url: "#" },
            { title: "Icons", url: "#" },
            { title: "Templates", url: "#" },
        ],
    },
]

// Simple and effective SVG selector component
function SimpleSVGSelector({ onSVGsChange }: { onSVGsChange: (svgs: SVGData[]) => void }) {
    const [svgs, setSVGs] = useState<SVGData[]>([])
    const [isDragging, setIsDragging] = useState(false)
    const [selectedSVG, setSelectedSVG] = useState<SVGData | null>(null)
    const [isClosing, setIsClosing] = useState(false)

    // Manejar tecla ESC para cerrar el modal
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && selectedSVG) {
                handleCloseModal()
            }
        }

        document.addEventListener('keydown', handleKeyDown)
        return () => document.removeEventListener('keydown', handleKeyDown)
    }, [selectedSVG])

    const handleAddSVG = (newSVG: Omit<SVGData, "id">) => {
        const svgWithId: SVGData = {
            ...newSVG,
            id: Date.now().toString(),
        }
        const updatedSVGs = [...svgs, svgWithId]
        setSVGs(updatedSVGs)
        onSVGsChange(updatedSVGs)
    }

    const handleDeleteSVG = (id: string) => {
        const updatedSVGs = svgs.filter((svg) => svg.id !== id)
        setSVGs(updatedSVGs)
        onSVGsChange(updatedSVGs)
    }

    const processSVGFile = (file: File) => {
        if (file.type !== "image/svg+xml") {
            alert("Please upload a valid SVG file.")
            return
        }

        // Verificar si ya existe un SVG con el mismo nombre
        const fileName = file.name.replace(".svg", "")
        const existingSVG = svgs.find(svg => svg.name === fileName)
        if (existingSVG) {
            alert(`El archivo "${fileName}" ya ha sido subido.`)
            return
        }

        const reader = new FileReader()
        reader.onload = (e) => {
            if (e.target?.result) {
                const svgContent = e.target.result as string
                handleAddSVG({
                    name: fileName,
                    svgContent,
                })

                // Limpiar el input para permitir re-subir el mismo archivo
                const input = document.getElementById("simple-svg-upload") as HTMLInputElement
                if (input) {
                    input.value = ""
                }
            }
        }
        reader.readAsText(file)
    }

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault()
        setIsDragging(false)
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processSVGFile(e.dataTransfer.files[0])
        }
    }

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processSVGFile(e.target.files[0])
        }
    }

    const handleSVGClick = (svg: SVGData) => {
        setSelectedSVG(svg)
    }

    const handleCloseModal = () => {
        setIsClosing(true)
        setSelectedSVG(null)

        // Reactivar hover después de que termine la animación
        setTimeout(() => {
            setIsClosing(false)
        }, 150) // Tiempo mínimo para el fade
    }

    const handleDownloadSVG = (svg: SVGData) => {
        const blob = new Blob([svg.svgContent], { type: 'image/svg+xml' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${svg.name}.svg`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
    }

    return (
        <div className="w-full">
            <div className="flex gap-6 overflow-x-auto pb-4 pt-2 px-2">
                {/* Upload box - siempre a la izquierda */}
                <div className="flex-shrink-0 py-2">
                    <div
                        className={`w-[200px] h-[200px] border-4 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all
              ${isDragging ? "border-primary bg-primary/5" : "border-muted-foreground/40 hover:border-primary/60 hover:bg-muted/60"}
            `}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                        onDragLeave={(e) => { e.preventDefault(); setIsDragging(false) }}
                        onDrop={handleDrop}
                        onClick={() => document.getElementById("simple-svg-upload")?.click()}
                    >
                        <input
                            id="simple-svg-upload"
                            type="file"
                            accept=".svg"
                            className="hidden"
                            onChange={handleFileInputChange}
                        />
                        <svg className="h-10 w-10 text-muted-foreground mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="17 8 12 3 7 8" />
                            <line x1="12" x2="12" y1="3" y2="15" />
                        </svg>
                        <p className="text-sm font-medium text-muted-foreground text-center px-3 leading-relaxed">
                            {isDragging ? "Suelta el SVG aquí" : "Subir SVG"}
                        </p>
                    </div>
                </div>

                {/* SVGs subidos - se agregan hacia la derecha */}
                {svgs.map((svg) => (
                    <div key={svg.id} className="flex-shrink-0 py-2">
                        <div className="relative group">
                            {/* SVG siempre visible - se transforma con layoutId */}
                            <motion.div
                                layoutId={`svg-container-${svg.id}`}
                                className={`w-[200px] h-[200px] border-4 rounded-3xl overflow-hidden flex items-center justify-center p-4 bg-background cursor-pointer ${!isClosing ? 'hover:border-primary/60' : ''
                                    }`}
                                onClick={() => handleSVGClick(svg)}
                            >
                                <motion.div
                                    layoutId={`svg-content-${svg.id}`}
                                    dangerouslySetInnerHTML={{ __html: svg.svgContent }}
                                    className="w-full h-full flex items-center justify-center"
                                    data-svg-container
                                />
                            </motion.div>

                            {/* Botón delete solo visible cuando NO está seleccionado */}
                            {(!selectedSVG || selectedSVG.id !== svg.id) && (
                                <Button
                                    variant="destructive"
                                    size="icon"
                                    className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl shadow-lg z-10"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleDeleteSVG(svg.id)
                                    }}
                                >
                                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </svg>
                                </Button>
                            )}

                            {/* Nombre del SVG solo cuando NO está seleccionado */}
                            {(!selectedSVG || selectedSVG.id !== svg.id) && (
                                <p className="text-sm text-center mt-4 truncate px-2 font-medium leading-relaxed">{svg.name}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal usando layoutId */}
            {selectedSVG && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
                        onClick={handleCloseModal}
                    />

                    {/* Modal Content - El modal completo se transforma del card SVG */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        {/* El modal completo se transforma del contenedor SVG */}
                        <motion.div
                            layoutId={`svg-container-${selectedSVG.id}`}
                            className="bg-background rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Botón cerrar normal */}
                            <button
                                onClick={handleCloseModal}
                                className="absolute top-6 right-6 w-12 h-12 bg-destructive text-destructive-foreground rounded-2xl hover:bg-destructive/90 transition-colors flex items-center justify-center z-10"
                            >
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M18 6 6 18" />
                                    <path d="m6 6 12 12" />
                                </svg>
                            </button>

                            {/* Contenido del modal */}
                            <div className="pt-20 pb-8 px-8">
                                <div className="text-center mb-8">
                                    <h2 className="text-3xl font-bold mb-2">{selectedSVG.name}</h2>
                                    <p className="text-muted-foreground">Vista ampliada del SVG</p>
                                </div>

                                <div className="flex items-center justify-center min-h-[400px]">
                                    <motion.div
                                        layoutId={`svg-content-${selectedSVG.id}`}
                                        dangerouslySetInnerHTML={{ __html: selectedSVG.svgContent }}
                                        className="w-full h-full max-w-2xl max-h-[500px] flex items-center justify-center"
                                        data-svg-container
                                    />
                                </div>
                            </div>

                            {/* Footer del modal */}
                            <div className="flex items-center justify-end px-8 py-6 border-t bg-muted/30">
                                <div className="flex gap-3">
                                    <Button variant="outline" className="rounded-2xl" onClick={() => handleDownloadSVG(selectedSVG)}>
                                        <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                            <polyline points="7 10 12 15 17 10" />
                                        </svg>
                                        Descargar
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        className="rounded-2xl"
                                        onClick={() => {
                                            handleDeleteSVG(selectedSVG.id)
                                            handleCloseModal()
                                        }}
                                    >
                                        <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 6h18" />
                                            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                                            <path d="M8 6V4c0-1 1-2 2-2h4c0 1 1 2 2 2v2" />
                                        </svg>
                                        Eliminar
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </div>
    )
}

export function DesignaliCreative() {
    const [progress, setProgress] = useState(0)
    const [notifications, setNotifications] = useState(5)
    const [activeTab, setActiveTab] = useState("home")
    const [sidebarOpen, setSidebarOpen] = useState(true)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})
    const [eventosSubTab, setEventosSubTab] = useState("overview")
    const [eventForm, setEventForm] = useState({
        title: "",
        artist: "",
        venue: "",
        date: "",
        time: "",
        genre: "",
        description: "",
        image: null as File | null,
    })
    const [ticketTypes, setTicketTypes] = useState([
        { id: 1, name: "General", price: "", quantity: "", description: "", color: "#3b82f6" },
    ])

    // Simulate progress loading
    useEffect(() => {
        const timer = setTimeout(() => setProgress(100), 1000)
        return () => clearTimeout(timer)
    }, [])

    const toggleExpanded = (title: string) => {
        setExpandedItems((prev) => ({
            ...prev,
            [title]: !prev[title],
        }))
    }

    const handleSidebarAction = (action: string) => {
        switch (action) {
            case "view-all":
                setActiveTab("eventos")
                setEventosSubTab("overview")
                break
            case "create":
                setActiveTab("eventos")
                setEventosSubTab("crear")
                break
            case "tickets":
                setActiveTab("eventos")
                setEventosSubTab("tickets")
                break
            default:
                setActiveTab("eventos")
                setEventosSubTab("overview")
        }
    }

    const handleEventFormChange = (field: string, value: string) => {
        setEventForm(prev => ({ ...prev, [field]: value }))
    }

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (file) {
            setEventForm(prev => ({ ...prev, image: file }))
        }
    }

    const handleSVGsChange = (updatedSVGs: SVGData[]) => {
        // Handle SVGs change - you can add this to your form state if needed
        console.log("SVGs updated:", updatedSVGs)
    }

    const addTicketType = () => {
        const newTicket = {
            id: ticketTypes.length + 1,
            name: "",
            price: "",
            quantity: "",
            description: "",
            color: "#" + Math.floor(Math.random() * 16777215).toString(16)
        }
        setTicketTypes([...ticketTypes, newTicket])
    }

    const updateTicketType = (id: number, field: string, value: string) => {
        setTicketTypes(prev => prev.map(ticket =>
            ticket.id === id ? { ...ticket, [field]: value } : ticket
        ))
    }

    const removeTicketType = (id: number) => {
        if (ticketTypes.length > 1) {
            setTicketTypes(prev => prev.filter(ticket => ticket.id !== id))
        }
    }

    const SidebarComponent = ({ isMobile = false }) => (
        <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="flex aspect-square size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
                        <Wand2 className="size-5" />
                    </div>
                    <div>
                        <h2 className="font-semibold">Designali</h2>
                        <p className="text-xs text-muted-foreground">Creative Suite</p>
                    </div>
                </div>
                {isMobile && (
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-5 w-5" />
                    </Button>
                )}
            </div>

            <div className="px-3 py-2">
                <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input type="search" placeholder="Search..." className="w-full rounded-2xl bg-muted pl-9 pr-4 py-2" />
                </div>
            </div>

            <ScrollArea className="flex-1 px-3 py-2 overflow-y-auto">
                <div className="space-y-1">
                    {sidebarItems.map((item) => (
                        <div key={item.title} className="mb-1">
                            <button
                                className={cn(
                                    "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium",
                                    item.isActive ? "bg-primary/10 text-primary" : "hover:bg-muted",
                                )}
                                onClick={() => item.items && toggleExpanded(item.title)}
                            >
                                <div className="flex items-center gap-3">
                                    {item.icon}
                                    <span>{item.title}</span>
                                </div>
                                {item.badge && (
                                    <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                                        {item.badge}
                                    </Badge>
                                )}
                                {item.items && (
                                    <ChevronDown
                                        className={cn(
                                            "ml-2 h-4 w-4 transition-transform",
                                            expandedItems[item.title] ? "rotate-180" : "",
                                        )}
                                    />
                                )}
                            </button>

                            {item.items && expandedItems[item.title] && (
                                <div className="mt-1 ml-6 space-y-1 border-l pl-3">
                                    {/* Botones de acción principales */}
                                    {item.items.map((subItem) => (
                                        <button
                                            key={subItem.title}
                                            onClick={() => {
                                                if (subItem.action) {
                                                    handleSidebarAction(subItem.action)
                                                }
                                            }}
                                            className={cn(
                                                "flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm hover:bg-muted",
                                                subItem.action === "create" && "bg-primary/5 text-primary hover:bg-primary/10"
                                            )}
                                        >
                                            <div className="flex items-center gap-2">
                                                {subItem.icon}
                                                <span>{subItem.title}</span>
                                            </div>
                                            {subItem.badge && (
                                                <Badge variant="outline" className="ml-auto rounded-full px-2 py-0.5 text-xs">
                                                    {subItem.badge}
                                                </Badge>
                                            )}
                                        </button>
                                    ))}

                                    {item.title === "Eventos" && item.recentEvents && (
                                        <div className="mt-2 space-y-1">
                                            <div className="px-3 py-1">
                                                <p className="text-xs text-muted-foreground font-medium">Eventos Recientes</p>
                                            </div>
                                            {item.recentEvents.map((event) => (
                                                <button
                                                    key={event.id}
                                                    onClick={() => handleSidebarAction("view-all")}
                                                    className="flex w-full items-start rounded-xl px-3 py-1.5 text-xs hover:bg-muted/50 text-left"
                                                >
                                                    <p className="font-medium truncate text-sm">{event.title}</p>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </ScrollArea>

            <div className="border-t p-3">
                <div className="space-y-1">
                    <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                        <Settings className="h-5 w-5" />
                        <span>Settings</span>
                    </button>
                    <button className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium hover:bg-muted">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-6 w-6">
                                <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
                                <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                            <span>John Doe</span>
                        </div>
                        <Badge variant="outline" className="ml-auto">
                            Pro
                        </Badge>
                    </button>
                </div>
            </div>
        </div>
    )

    return (
        <div className="relative min-h-screen overflow-hidden bg-background">
            {/* Animated gradient background */}
            <motion.div
                className="absolute inset-0 -z-10 opacity-20"
                animate={{
                    background: [
                        "radial-gradient(circle at 50% 50%, rgba(120, 41, 190, 0.5) 0%, rgba(53, 71, 125, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
                        "radial-gradient(circle at 30% 70%, rgba(233, 30, 99, 0.5) 0%, rgba(81, 45, 168, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
                        "radial-gradient(circle at 70% 30%, rgba(76, 175, 80, 0.5) 0%, rgba(32, 119, 188, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
                        "radial-gradient(circle at 50% 50%, rgba(120, 41, 190, 0.5) 0%, rgba(53, 71, 125, 0.5) 50%, rgba(0, 0, 0, 0) 100%)",
                    ],
                }}
                transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />

            {/* Mobile menu overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)} />
            )}

            {/* Sidebar - Mobile */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 transform bg-background transition-transform duration-300 ease-in-out md:hidden",
                    mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
                )}
            >
                <div className="flex h-full flex-col border-r">
                    <SidebarComponent isMobile={true} />
                </div>
            </div>

            {/* Sidebar - Desktop */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 z-30 hidden w-64 transform border-r bg-background transition-transform duration-300 ease-in-out md:block",
                    sidebarOpen ? "translate-x-0" : "-translate-x-full",
                )}
            >
                <SidebarComponent />
            </div>

            {/* Main Content */}
            <div className={cn("min-h-screen transition-all duration-300 ease-in-out", sidebarOpen ? "md:pl-64" : "md:pl-0")}>
                <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur">
                    <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(true)}>
                        <Menu className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hidden md:flex" onClick={() => setSidebarOpen(!sidebarOpen)}>
                        <PanelLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex flex-1 items-center justify-between">
                        <h1 className="text-xl font-semibold">Designali Creative</h1>
                        <div className="flex items-center gap-3">
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className="rounded-2xl">
                                            <Cloud className="h-5 w-5" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Cloud Storage</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className="rounded-2xl">
                                            <MessageSquare className="h-5 w-5" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Messages</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="ghost" size="icon" className="rounded-2xl relative">
                                            <Bell className="h-5 w-5" />
                                            {notifications > 0 && (
                                                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
                                                    {notifications}
                                                </span>
                                            )}
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Notifications</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <Avatar className="h-9 w-9 border-2 border-primary">
                                <AvatarImage src="/placeholder.svg?height=40&width=40" alt="User" />
                                <AvatarFallback>JD</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 md:p-6">
                    <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                            <TabsList className="grid w-full max-w-[720px] grid-cols-6 rounded-2xl p-1">
                                <TabsTrigger value="home" className="rounded-xl data-[state=active]:rounded-xl">
                                    Home
                                </TabsTrigger>
                                <TabsTrigger value="apps" className="rounded-xl data-[state=active]:rounded-xl">
                                    Apps
                                </TabsTrigger>
                                <TabsTrigger value="files" className="rounded-xl data-[state=active]:rounded-xl">
                                    Files
                                </TabsTrigger>
                                <TabsTrigger value="projects" className="rounded-xl data-[state=active]:rounded-xl">
                                    Projects
                                </TabsTrigger>
                                <TabsTrigger value="learn" className="rounded-xl data-[state=active]:rounded-xl">
                                    Learn
                                </TabsTrigger>
                                <TabsTrigger value="eventos" className="rounded-xl data-[state=active]:rounded-xl">
                                    Eventos
                                </TabsTrigger>
                            </TabsList>
                            <div className="hidden md:flex gap-2">
                                <Button variant="outline" className="rounded-2xl">
                                    <Download className="mr-2 h-4 w-4" />
                                    Install App
                                </Button>
                                <Button className="rounded-2xl">
                                    <Plus className="mr-2 h-4 w-4" />
                                    New Project
                                </Button>
                            </div>
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}
                            >
                                <TabsContent value="home" className="space-y-8 mt-0">
                                    <section>
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5 }}
                                            className="overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-8 text-white"
                                        >
                                            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                                                <div className="space-y-4">
                                                    <Badge className="bg-white/20 text-white hover:bg-white/30 rounded-xl">Premium</Badge>
                                                    <h2 className="text-3xl font-bold">Welcome to DesignAli Creative Suite</h2>
                                                    <p className="max-w-[600px] text-white/80">
                                                        Unleash your creativity with our comprehensive suite of professional design tools and
                                                        resources.
                                                    </p>
                                                    <div className="flex flex-wrap gap-3">
                                                        <Button className="rounded-2xl bg-white text-indigo-700 hover:bg-white/90">
                                                            Explore Plans
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            className="rounded-2xl bg-transparent border-white text-white hover:bg-white/10"
                                                        >
                                                            Take a Tour
                                                        </Button>
                                                    </div>
                                                </div>
                                                <div className="hidden lg:block">
                                                    <motion.div
                                                        animate={{ rotate: 360 }}
                                                        transition={{ duration: 50, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                                        className="relative h-40 w-40"
                                                    >
                                                        <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-md" />
                                                        <div className="absolute inset-4 rounded-full bg-white/20" />
                                                        <div className="absolute inset-8 rounded-full bg-white/30" />
                                                        <div className="absolute inset-12 rounded-full bg-white/40" />
                                                        <div className="absolute inset-16 rounded-full bg-white/50" />
                                                    </motion.div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </section>

                                    <section className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-2xl font-semibold">Recent Apps</h2>
                                            <Button variant="ghost" className="rounded-2xl">
                                                View All
                                            </Button>
                                        </div>
                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                                            {apps
                                                .filter((app) => app.recent)
                                                .map((app) => (
                                                    <motion.div key={app.name} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                                                        <Card className="overflow-hidden rounded-3xl border-2 hover:border-primary/50 transition-all duration-300">
                                                            <CardHeader className="pb-2">
                                                                <div className="flex items-center justify-between">
                                                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
                                                                        {app.icon}
                                                                    </div>
                                                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-2xl">
                                                                        <Star className="h-4 w-4" />
                                                                    </Button>
                                                                </div>
                                                            </CardHeader>
                                                            <CardContent className="pb-2">
                                                                <CardTitle className="text-lg">{app.name}</CardTitle>
                                                                <CardDescription>{app.description}</CardDescription>
                                                            </CardContent>
                                                            <CardFooter>
                                                                <Button variant="secondary" className="w-full rounded-2xl">
                                                                    Open
                                                                </Button>
                                                            </CardFooter>
                                                        </Card>
                                                    </motion.div>
                                                ))}
                                        </div>
                                    </section>

                                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                                        <section className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h2 className="text-2xl font-semibold">Recent Files</h2>
                                                <Button variant="ghost" className="rounded-2xl">
                                                    View All
                                                </Button>
                                            </div>
                                            <div className="rounded-3xl border">
                                                <div className="grid grid-cols-1 divide-y">
                                                    {recentFiles.slice(0, 4).map((file) => (
                                                        <motion.div
                                                            key={file.name}
                                                            whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                                                            className="flex items-center justify-between p-4"
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-muted">
                                                                    {file.icon}
                                                                </div>
                                                                <div>
                                                                    <p className="font-medium">{file.name}</p>
                                                                    <p className="text-sm text-muted-foreground">
                                                                        {file.app} • {file.modified}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                {file.shared && (
                                                                    <Badge variant="outline" className="rounded-xl">
                                                                        <Users className="mr-1 h-3 w-3" />
                                                                        {file.collaborators}
                                                                    </Badge>
                                                                )}
                                                                <Button variant="ghost" size="sm" className="rounded-xl">
                                                                    Open
                                                                </Button>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </section>

                                        <section className="space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h2 className="text-2xl font-semibold">Active Projects</h2>
                                                <Button variant="ghost" className="rounded-2xl">
                                                    View All
                                                </Button>
                                            </div>
                                            <div className="rounded-3xl border">
                                                <div className="grid grid-cols-1 divide-y">
                                                    {projects.slice(0, 3).map((project) => (
                                                        <motion.div
                                                            key={project.name}
                                                            whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                                                            className="p-4"
                                                        >
                                                            <div className="flex items-center justify-between mb-2">
                                                                <h3 className="font-medium">{project.name}</h3>
                                                                <Badge variant="outline" className="rounded-xl">
                                                                    Due {project.dueDate}
                                                                </Badge>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                                                            <div className="space-y-2">
                                                                <div className="flex items-center justify-between text-sm">
                                                                    <span>Progress</span>
                                                                    <span>{project.progress}%</span>
                                                                </div>
                                                                <Progress value={project.progress} className="h-2 rounded-xl" />
                                                            </div>
                                                            <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                                                                <div className="flex items-center">
                                                                    <Users className="mr-1 h-4 w-4" />
                                                                    {project.members} members
                                                                </div>
                                                                <div className="flex items-center">
                                                                    <FileText className="mr-1 h-4 w-4" />
                                                                    {project.files} files
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </div>
                                        </section>
                                    </div>

                                    <section className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <h2 className="text-2xl font-semibold">Community Highlights</h2>
                                            <Button variant="ghost" className="rounded-2xl">
                                                Explore
                                            </Button>
                                        </div>
                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                            {communityPosts.map((post) => (
                                                <motion.div key={post.title} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                                                    <Card className="overflow-hidden rounded-3xl">
                                                        <div className="aspect-[4/3] overflow-hidden bg-muted">
                                                            <img
                                                                src={post.image || "/placeholder.svg"}
                                                                alt={post.title}
                                                                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                                                            />
                                                        </div>
                                                        <CardContent className="p-4">
                                                            <h3 className="font-semibold">{post.title}</h3>
                                                            <p className="text-sm text-muted-foreground">by {post.author}</p>
                                                            <div className="mt-2 flex items-center justify-between text-sm">
                                                                <div className="flex items-center gap-2">
                                                                    <Heart className="h-4 w-4 text-red-500" />
                                                                    {post.likes}
                                                                    <MessageSquare className="ml-2 h-4 w-4 text-blue-500" />
                                                                    {post.comments}
                                                                </div>
                                                                <span className="text-muted-foreground">{post.time}</span>
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </section>
                                </TabsContent>

                                <TabsContent value="eventos" className="space-y-8 mt-0">
                                    {eventosSubTab === "overview" && (
                                        <>
                                            <section>
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.5 }}
                                                    className="overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 via-red-600 to-orange-600 p-8 text-white"
                                                >
                                                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                                        <div className="space-y-2">
                                                            <h2 className="text-3xl font-bold">Gestión de Conciertos</h2>
                                                            <p className="max-w-[600px] text-white/80">
                                                                Crea, gestiona y vende tickets para tus eventos musicales de manera profesional.
                                                            </p>
                                                        </div>
                                                        <Button
                                                            className="w-fit rounded-2xl bg-white text-red-700 hover:bg-white/90"
                                                            onClick={() => setEventosSubTab("crear")}
                                                        >
                                                            <Plus className="mr-2 h-4 w-4" />
                                                            Crear Concierto
                                                        </Button>
                                                    </div>
                                                </motion.div>
                                            </section>

                                            <div className="flex flex-wrap gap-3 mb-6">
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Calendar className="mr-2 h-4 w-4" />
                                                    Todos los Eventos
                                                </Button>
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Clock className="mr-2 h-4 w-4" />
                                                    Próximos
                                                </Button>
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Ticket className="mr-2 h-4 w-4" />
                                                    En Venta
                                                </Button>
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Star className="mr-2 h-4 w-4" />
                                                    Agotados
                                                </Button>
                                                <div className="flex-1"></div>
                                                <div className="relative w-full md:w-auto mt-3 md:mt-0">
                                                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input
                                                        type="search"
                                                        placeholder="Buscar conciertos..."
                                                        className="w-full rounded-2xl pl-9 md:w-[200px]"
                                                    />
                                                </div>
                                            </div>

                                            <section className="space-y-4">
                                                <h2 className="text-2xl font-semibold">Próximos Conciertos</h2>
                                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                                    {concerts.map((concert) => (
                                                        <motion.div key={concert.id} whileHover={{ scale: 1.02, y: -5 }} whileTap={{ scale: 0.98 }}>
                                                            <Card className="overflow-hidden rounded-3xl border hover:border-primary/50 transition-all duration-300">
                                                                <div className="aspect-video overflow-hidden bg-muted relative">
                                                                    <img
                                                                        src={concert.image || "/placeholder.svg"}
                                                                        alt={concert.title}
                                                                        className="h-full w-full object-cover"
                                                                    />
                                                                    <div className="absolute top-3 right-3">
                                                                        <Badge
                                                                            className={cn(
                                                                                "rounded-xl",
                                                                                concert.status === "sold-out"
                                                                                    ? "bg-red-500 hover:bg-red-600"
                                                                                    : "bg-green-500 hover:bg-green-600"
                                                                            )}
                                                                        >
                                                                            {concert.status === "sold-out" ? "Agotado" : "En Venta"}
                                                                        </Badge>
                                                                    </div>
                                                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                                                                        <Badge variant="outline" className="mb-2 bg-white/20 text-white border-white/30">
                                                                            {concert.genre}
                                                                        </Badge>
                                                                        <h3 className="text-lg font-bold">{concert.title}</h3>
                                                                        <p className="text-sm text-white/90">{concert.artist}</p>
                                                                    </div>
                                                                </div>
                                                                <CardContent className="p-4">
                                                                    <div className="space-y-2">
                                                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                            <MapPin className="h-4 w-4" />
                                                                            {concert.venue}
                                                                        </div>
                                                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                            <Calendar className="h-4 w-4" />
                                                                            {new Date(concert.date).toLocaleDateString('es-ES')} • {concert.time}
                                                                        </div>
                                                                        <div className="flex items-center justify-between">
                                                                            <span className="text-lg font-bold text-primary">{concert.price}</span>
                                                                            <div className="text-sm text-muted-foreground">
                                                                                {concert.ticketsSold}/{concert.totalTickets} tickets
                                                                            </div>
                                                                        </div>
                                                                        <Progress
                                                                            value={(concert.ticketsSold / concert.totalTickets) * 100}
                                                                            className="h-2 rounded-xl"
                                                                        />
                                                                    </div>
                                                                </CardContent>
                                                                <CardFooter className="flex gap-2 p-4">
                                                                    <Button variant="secondary" className="flex-1 rounded-2xl">
                                                                        Ver Detalles
                                                                    </Button>
                                                                    <Button variant="outline" size="icon" className="rounded-2xl">
                                                                        <Share2 className="h-4 w-4" />
                                                                    </Button>
                                                                </CardFooter>
                                                            </Card>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            </section>

                                            <section className="space-y-4">
                                                <div className="flex items-center justify-between">
                                                    <h2 className="text-2xl font-semibold">Gestión de Tickets</h2>
                                                    <Button
                                                        variant="ghost"
                                                        className="rounded-2xl"
                                                        onClick={() => setEventosSubTab("tickets")}
                                                    >
                                                        Ver Todos
                                                    </Button>
                                                </div>
                                                <div className="rounded-3xl border overflow-hidden">
                                                    <div className="bg-muted/50 p-3 hidden md:grid md:grid-cols-12 text-sm font-medium">
                                                        <div className="col-span-3">Evento</div>
                                                        <div className="col-span-2">Tipo</div>
                                                        <div className="col-span-2">Precio</div>
                                                        <div className="col-span-2">Vendidos</div>
                                                        <div className="col-span-2">Estado</div>
                                                        <div className="col-span-1">Acciones</div>
                                                    </div>
                                                    <div className="divide-y">
                                                        {tickets.slice(0, 6).map((ticket) => (
                                                            <motion.div
                                                                key={ticket.id}
                                                                whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                                                                className="p-3 md:grid md:grid-cols-12 items-center flex flex-col md:flex-row gap-3 md:gap-0"
                                                            >
                                                                <div className="col-span-3 w-full md:w-auto">
                                                                    <p className="font-medium">{ticket.eventTitle}</p>
                                                                    <p className="text-sm text-muted-foreground">{ticket.date}</p>
                                                                </div>
                                                                <div className="col-span-2 text-sm md:text-base">{ticket.ticketType}</div>
                                                                <div className="col-span-2 text-sm md:text-base font-medium">{ticket.price}</div>
                                                                <div className="col-span-2 text-sm md:text-base">
                                                                    {ticket.sold}/{ticket.quantity}
                                                                </div>
                                                                <div className="col-span-2">
                                                                    <Badge
                                                                        variant="outline"
                                                                        className={cn(
                                                                            "rounded-xl",
                                                                            ticket.status === "sold-out"
                                                                                ? "border-red-500 text-red-500"
                                                                                : "border-green-500 text-green-500"
                                                                        )}
                                                                    >
                                                                        {ticket.status === "sold-out" ? "Agotado" : "Activo"}
                                                                    </Badge>
                                                                </div>
                                                                <div className="col-span-1">
                                                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl">
                                                                        <MoreHorizontal className="h-4 w-4" />
                                                                    </Button>
                                                                </div>
                                                            </motion.div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </section>

                                            <section className="space-y-4">
                                                <h2 className="text-2xl font-semibold">Estadísticas Rápidas</h2>
                                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                                    <Card className="rounded-3xl p-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10">
                                                                <Ticket className="h-6 w-6 text-blue-500" />
                                                            </div>
                                                            <div>
                                                                <p className="text-2xl font-bold">2,468</p>
                                                                <p className="text-sm text-muted-foreground">Tickets Vendidos</p>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                    <Card className="rounded-3xl p-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10">
                                                                <TrendingUp className="h-6 w-6 text-green-500" />
                                                            </div>
                                                            <div>
                                                                <p className="text-2xl font-bold">$89.2M</p>
                                                                <p className="text-sm text-muted-foreground">Ingresos Totales</p>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                    <Card className="rounded-3xl p-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10">
                                                                <Calendar className="h-6 w-6 text-purple-500" />
                                                            </div>
                                                            <div>
                                                                <p className="text-2xl font-bold">4</p>
                                                                <p className="text-sm text-muted-foreground">Eventos Activos</p>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                    <Card className="rounded-3xl p-6">
                                                        <div className="flex items-center gap-3">
                                                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10">
                                                                <Music className="h-6 w-6 text-orange-500" />
                                                            </div>
                                                            <div>
                                                                <p className="text-2xl font-bold">12</p>
                                                                <p className="text-sm text-muted-foreground">Artistas</p>
                                                            </div>
                                                        </div>
                                                    </Card>
                                                </div>
                                            </section>
                                        </>
                                    )}

                                    {eventosSubTab === "crear" && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="space-y-8"
                                        >
                                            <div className="flex items-center gap-4">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="rounded-2xl"
                                                    onClick={() => setEventosSubTab("overview")}
                                                >
                                                    <ArrowLeft className="h-5 w-5" />
                                                </Button>
                                                <div>
                                                    <h1 className="text-3xl font-bold">Crear Nuevo Concierto</h1>
                                                    <p className="text-muted-foreground">Configura todos los detalles de tu evento musical</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 gap-8">
                                                {/* Formulario Principal */}
                                                <div className="space-y-6">
                                                    <Card className="rounded-3xl p-6">
                                                        <CardHeader className="px-0 pt-0">
                                                            <CardTitle className="flex items-center gap-2">
                                                                <Music className="h-5 w-5" />
                                                                Información del Evento
                                                            </CardTitle>
                                                            <CardDescription>
                                                                Detalles básicos del concierto
                                                            </CardDescription>
                                                        </CardHeader>
                                                        <CardContent className="px-0 space-y-4">
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="title">Título del Concierto</Label>
                                                                    <Input
                                                                        id="title"
                                                                        placeholder="Ej: Rock en el Parque 2025"
                                                                        value={eventForm.title}
                                                                        onChange={(e) => handleEventFormChange("title", e.target.value)}
                                                                        className="rounded-2xl"
                                                                    />
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="artist">Artista Principal</Label>
                                                                    <Input
                                                                        id="artist"
                                                                        placeholder="Ej: Los Rockeros"
                                                                        value={eventForm.artist}
                                                                        onChange={(e) => handleEventFormChange("artist", e.target.value)}
                                                                        className="rounded-2xl"
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="venue">Venue</Label>
                                                                    <Select onValueChange={(value) => handleEventFormChange("venue", value)}>
                                                                        <SelectTrigger className="rounded-2xl">
                                                                            <SelectValue placeholder="Seleccionar venue" />
                                                                        </SelectTrigger>
                                                                        <SelectContent>
                                                                            <SelectItem value="estadio-nacional">Estadio Nacional</SelectItem>
                                                                            <SelectItem value="teatro-colon">Teatro Colón</SelectItem>
                                                                            <SelectItem value="club-nocturno">Club Nocturno</SelectItem>
                                                                            <SelectItem value="cafe-cultural">Café Cultural</SelectItem>
                                                                        </SelectContent>
                                                                    </Select>
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="genre">Género Musical</Label>
                                                                    <Select onValueChange={(value) => handleEventFormChange("genre", value)}>
                                                                        <SelectTrigger className="rounded-2xl">
                                                                            <SelectValue placeholder="Seleccionar género" />
                                                                        </SelectTrigger>
                                                                        <SelectContent>
                                                                            <SelectItem value="rock">Rock</SelectItem>
                                                                            <SelectItem value="jazz">Jazz</SelectItem>
                                                                            <SelectItem value="electronica">Electrónica</SelectItem>
                                                                            <SelectItem value="acustico">Acústico</SelectItem>
                                                                            <SelectItem value="pop">Pop</SelectItem>
                                                                            <SelectItem value="reggaeton">Reggaeton</SelectItem>
                                                                        </SelectContent>
                                                                    </Select>
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="date">Fecha del Evento</Label>
                                                                    <Input
                                                                        id="date"
                                                                        type="date"
                                                                        value={eventForm.date}
                                                                        onChange={(e) => handleEventFormChange("date", e.target.value)}
                                                                        className="rounded-2xl"
                                                                    />
                                                                </div>
                                                                <div className="space-y-2">
                                                                    <Label htmlFor="time">Hora de Inicio</Label>
                                                                    <Input
                                                                        id="time"
                                                                        type="time"
                                                                        value={eventForm.time}
                                                                        onChange={(e) => handleEventFormChange("time", e.target.value)}
                                                                        className="rounded-2xl"
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="space-y-2">
                                                                <Label htmlFor="description">Descripción</Label>
                                                                <Textarea
                                                                    id="description"
                                                                    placeholder="Describe tu evento, artistas invitados, experiencia esperada..."
                                                                    value={eventForm.description}
                                                                    onChange={(e) => handleEventFormChange("description", e.target.value)}
                                                                    className="rounded-2xl min-h-[100px]"
                                                                />
                                                            </div>

                                                            <div className="space-y-2">
                                                                <Label htmlFor="image">Imagen del Evento</Label>
                                                                <div className="border-2 border-dashed border-muted-foreground/25 rounded-2xl p-6 text-center">
                                                                    <input
                                                                        id="image"
                                                                        type="file"
                                                                        accept="image/*"
                                                                        onChange={handleImageUpload}
                                                                        className="hidden"
                                                                    />
                                                                    <label htmlFor="image" className="cursor-pointer">
                                                                        <div className="flex flex-col items-center gap-2">
                                                                            <Upload className="h-8 w-8 text-muted-foreground" />
                                                                            <p className="text-sm text-muted-foreground">
                                                                                Haz clic para subir una imagen o arrastra aquí
                                                                            </p>
                                                                            <p className="text-xs text-muted-foreground">
                                                                                PNG, JPG hasta 10MB
                                                                            </p>
                                                                        </div>
                                                                    </label>
                                                                    {eventForm.image && (
                                                                        <p className="mt-2 text-sm text-green-600">
                                                                            Imagen seleccionada: {eventForm.image.name}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </CardContent>
                                                    </Card>

                                                    {/* Configuración de Tickets */}
                                                    <Card className="rounded-3xl p-6">
                                                        <CardHeader className="px-0 pt-0">
                                                            <div className="flex items-center justify-between">
                                                                <div>
                                                                    <CardTitle className="flex items-center gap-2">
                                                                        <Ticket className="h-5 w-5" />
                                                                        Tipos de Tickets
                                                                    </CardTitle>
                                                                    <CardDescription>
                                                                        Configura los diferentes tipos de entradas
                                                                    </CardDescription>
                                                                </div>
                                                                <Button onClick={addTicketType} size="sm" className="rounded-2xl">
                                                                    <Plus className="h-4 w-4 mr-2" />
                                                                    Agregar Tipo
                                                                </Button>
                                                            </div>
                                                        </CardHeader>
                                                        <CardContent className="px-0 space-y-4">
                                                            {ticketTypes.map((ticket, index) => (
                                                                <div key={ticket.id} className="border rounded-2xl p-4 space-y-4">
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="flex items-center gap-2">
                                                                            <div
                                                                                className="w-4 h-4 rounded-full"
                                                                                style={{ backgroundColor: ticket.color }}
                                                                            />
                                                                            <h4 className="font-medium">Tipo de Ticket #{index + 1}</h4>
                                                                        </div>
                                                                        {ticketTypes.length > 1 && (
                                                                            <Button
                                                                                variant="ghost"
                                                                                size="sm"
                                                                                onClick={() => removeTicketType(ticket.id)}
                                                                                className="text-red-500 hover:text-red-700"
                                                                            >
                                                                                <Trash2 className="h-4 w-4" />
                                                                            </Button>
                                                                        )}
                                                                    </div>

                                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                                                        <div className="space-y-2">
                                                                            <Label>Nombre del Ticket</Label>
                                                                            <Input
                                                                                placeholder="Ej: VIP, General, Early Bird"
                                                                                value={ticket.name}
                                                                                onChange={(e) => updateTicketType(ticket.id, "name", e.target.value)}
                                                                                className="rounded-2xl"
                                                                            />
                                                                        </div>
                                                                        <div className="space-y-2">
                                                                            <Label>Precio</Label>
                                                                            <div className="relative">
                                                                                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                                                <Input
                                                                                    placeholder="45.000"
                                                                                    value={ticket.price}
                                                                                    onChange={(e) => updateTicketType(ticket.id, "price", e.target.value)}
                                                                                    className="rounded-2xl pl-9"
                                                                                />
                                                                            </div>
                                                                        </div>
                                                                        <div className="space-y-2">
                                                                            <Label>Cantidad</Label>
                                                                            <Input
                                                                                placeholder="100"
                                                                                type="number"
                                                                                value={ticket.quantity}
                                                                                onChange={(e) => updateTicketType(ticket.id, "quantity", e.target.value)}
                                                                                className="rounded-2xl"
                                                                            />
                                                                        </div>
                                                                    </div>

                                                                    <div className="space-y-2">
                                                                        <Label>Descripción (Opcional)</Label>
                                                                        <Input
                                                                            placeholder="Incluye acceso VIP, bebida gratis, etc."
                                                                            value={ticket.description}
                                                                            onChange={(e) => updateTicketType(ticket.id, "description", e.target.value)}
                                                                            className="rounded-2xl"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </CardContent>
                                                    </Card>

                                                    {/* Configuración de SVGs */}
                                                    <Card className="rounded-3xl p-6">
                                                        <CardHeader className="px-0 pt-0">
                                                            <CardTitle className="flex items-center gap-2">
                                                                <ImageIcon className="h-5 w-5" />
                                                                Sectores del Evento
                                                            </CardTitle>
                                                            <CardDescription>
                                                                Sube íconos SVG que representen los sectores que cubre tu evento
                                                            </CardDescription>
                                                        </CardHeader>
                                                        <CardContent className="px-0">
                                                            <SimpleSVGSelector onSVGsChange={handleSVGsChange} />
                                                        </CardContent>
                                                    </Card>
                                                </div>

                                                <div className="flex flex-col gap-3 max-w-md mx-auto">
                                                    <Button className="w-full rounded-2xl" size="lg">
                                                        <Save className="mr-2 h-4 w-4" />
                                                        Crear Concierto
                                                    </Button>
                                                    <Button variant="outline" className="w-full rounded-2xl" size="lg">
                                                        Guardar como Borrador
                                                    </Button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {eventosSubTab === "tickets" && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="space-y-8"
                                        >
                                            <div className="flex items-center gap-4">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="rounded-2xl"
                                                    onClick={() => setEventosSubTab("overview")}
                                                >
                                                    <ArrowLeft className="h-5 w-5" />
                                                </Button>
                                                <div>
                                                    <h1 className="text-3xl font-bold">Gestión de Tickets</h1>
                                                    <p className="text-muted-foreground">Administra todos los tipos de tickets de tus eventos</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-3 mb-6">
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Ticket className="mr-2 h-4 w-4" />
                                                    Todos los Tickets
                                                </Button>
                                                <Button variant="outline" className="rounded-2xl">
                                                    <TrendingUp className="mr-2 h-4 w-4" />
                                                    Más Vendidos
                                                </Button>
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Clock className="mr-2 h-4 w-4" />
                                                    Próximos a Agotar
                                                </Button>
                                                <Button variant="outline" className="rounded-2xl">
                                                    <Star className="mr-2 h-4 w-4" />
                                                    Agotados
                                                </Button>
                                                <div className="flex-1"></div>
                                                <div className="relative w-full md:w-auto mt-3 md:mt-0">
                                                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                    <Input
                                                        type="search"
                                                        placeholder="Buscar tickets..."
                                                        className="w-full rounded-2xl pl-9 md:w-[200px]"
                                                    />
                                                </div>
                                            </div>

                                            {/* Estadísticas de Tickets */}
                                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                                <Card className="rounded-3xl p-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10">
                                                            <Ticket className="h-6 w-6 text-blue-500" />
                                                        </div>
                                                        <div>
                                                            <p className="text-2xl font-bold">2,468</p>
                                                            <p className="text-sm text-muted-foreground">Total Vendidos</p>
                                                        </div>
                                                    </div>
                                                </Card>
                                                <Card className="rounded-3xl p-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500/10">
                                                            <DollarSign className="h-6 w-6 text-green-500" />
                                                        </div>
                                                        <div>
                                                            <p className="text-2xl font-bold">$156.8K</p>
                                                            <p className="text-sm text-muted-foreground">Ingresos</p>
                                                        </div>
                                                    </div>
                                                </Card>
                                                <Card className="rounded-3xl p-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10">
                                                            <Clock className="h-6 w-6 text-orange-500" />
                                                        </div>
                                                        <div>
                                                            <p className="text-2xl font-bold">1,832</p>
                                                            <p className="text-sm text-muted-foreground">Disponibles</p>
                                                        </div>
                                                    </div>
                                                </Card>
                                                <Card className="rounded-3xl p-6">
                                                    <div className="flex items-center gap-3">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/10">
                                                            <Star className="h-6 w-6 text-red-500" />
                                                        </div>
                                                        <div>
                                                            <p className="text-2xl font-bold">3</p>
                                                            <p className="text-sm text-muted-foreground">Agotados</p>
                                                        </div>
                                                    </div>
                                                </Card>
                                            </div>

                                            {/* Tabla Detallada de Tickets */}
                                            <Card className="rounded-3xl overflow-hidden">
                                                <CardHeader>
                                                    <div className="flex items-center justify-between">
                                                        <CardTitle>Todos los Tickets</CardTitle>
                                                        <div className="flex gap-2">
                                                            <Button variant="outline" size="sm" className="rounded-2xl">
                                                                <Download className="mr-2 h-4 w-4" />
                                                                Exportar
                                                            </Button>
                                                            <Button size="sm" className="rounded-2xl">
                                                                <Plus className="mr-2 h-4 w-4" />
                                                                Nuevo Ticket
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="p-0">
                                                    <div className="overflow-x-auto">
                                                        <div className="bg-muted/50 p-4 hidden md:grid md:grid-cols-12 text-sm font-medium border-b">
                                                            <div className="col-span-3">Evento</div>
                                                            <div className="col-span-2">Tipo</div>
                                                            <div className="col-span-1">Precio</div>
                                                            <div className="col-span-2">Vendidos/Total</div>
                                                            <div className="col-span-1">% Vendido</div>
                                                            <div className="col-span-2">Estado</div>
                                                            <div className="col-span-1">Acciones</div>
                                                        </div>
                                                        <div className="divide-y">
                                                            {tickets.map((ticket) => (
                                                                <motion.div
                                                                    key={ticket.id}
                                                                    whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
                                                                    className="p-4 md:grid md:grid-cols-12 items-center flex flex-col md:flex-row gap-3 md:gap-0"
                                                                >
                                                                    <div className="col-span-3 w-full md:w-auto">
                                                                        <p className="font-medium">{ticket.eventTitle}</p>
                                                                        <p className="text-sm text-muted-foreground">{ticket.date}</p>
                                                                    </div>
                                                                    <div className="col-span-2">
                                                                        <Badge variant="outline" className="rounded-xl">
                                                                            {ticket.ticketType}
                                                                        </Badge>
                                                                    </div>
                                                                    <div className="col-span-1 font-medium">{ticket.price}</div>
                                                                    <div className="col-span-2">
                                                                        <div className="space-y-1">
                                                                            <div className="text-sm">
                                                                                {ticket.sold}/{ticket.quantity}
                                                                            </div>
                                                                            <Progress
                                                                                value={(ticket.sold / ticket.quantity) * 100}
                                                                                className="h-2 rounded-xl"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className="col-span-1 text-sm font-medium">
                                                                        {Math.round((ticket.sold / ticket.quantity) * 100)}%
                                                                    </div>
                                                                    <div className="col-span-2">
                                                                        <Badge
                                                                            variant="outline"
                                                                            className={cn(
                                                                                "rounded-xl",
                                                                                ticket.status === "sold-out"
                                                                                    ? "border-red-500 text-red-500"
                                                                                    : "border-green-500 text-green-500"
                                                                            )}
                                                                        >
                                                                            {ticket.status === "sold-out" ? "Agotado" : "Activo"}
                                                                        </Badge>
                                                                    </div>
                                                                    <div className="col-span-1">
                                                                        <div className="flex gap-1">
                                                                            <TooltipProvider>
                                                                                <Tooltip>
                                                                                    <TooltipTrigger asChild>
                                                                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl">
                                                                                            <Edit className="h-4 w-4" />
                                                                                        </Button>
                                                                                    </TooltipTrigger>
                                                                                    <TooltipContent>Editar</TooltipContent>
                                                                                </Tooltip>
                                                                            </TooltipProvider>
                                                                            <TooltipProvider>
                                                                                <Tooltip>
                                                                                    <TooltipTrigger asChild>
                                                                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl">
                                                                                            <Copy className="h-4 w-4" />
                                                                                        </Button>
                                                                                    </TooltipTrigger>
                                                                                    <TooltipContent>Duplicar</TooltipContent>
                                                                                </Tooltip>
                                                                            </TooltipProvider>
                                                                            <TooltipProvider>
                                                                                <Tooltip>
                                                                                    <TooltipTrigger asChild>
                                                                                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-xl">
                                                                                            <MoreHorizontal className="h-4 w-4" />
                                                                                        </Button>
                                                                                    </TooltipTrigger>
                                                                                    <TooltipContent>Más opciones</TooltipContent>
                                                                                </Tooltip>
                                                                            </TooltipProvider>
                                                                        </div>
                                                                    </div>
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>

                                            {/* Configuraciones Avanzadas */}
                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                                <Card className="rounded-3xl p-6">
                                                    <CardHeader className="px-0 pt-0">
                                                        <CardTitle className="flex items-center gap-2">
                                                            <Settings className="h-5 w-5" />
                                                            Configuración de Ventas
                                                        </CardTitle>
                                                        <CardDescription>
                                                            Ajustes generales para la venta de tickets
                                                        </CardDescription>
                                                    </CardHeader>
                                                    <CardContent className="px-0 space-y-4">
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <Label className="text-sm font-medium">Venta Automática</Label>
                                                                <p className="text-xs text-muted-foreground">
                                                                    Activar venta automática cuando se publique el evento
                                                                </p>
                                                            </div>
                                                            <Switch />
                                                        </div>
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <Label className="text-sm font-medium">Límite por Persona</Label>
                                                                <p className="text-xs text-muted-foreground">
                                                                    Máximo 4 tickets por compra
                                                                </p>
                                                            </div>
                                                            <Switch defaultChecked />
                                                        </div>
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <Label className="text-sm font-medium">Notificaciones</Label>
                                                                <p className="text-xs text-muted-foreground">
                                                                    Alertas cuando queden pocos tickets
                                                                </p>
                                                            </div>
                                                            <Switch defaultChecked />
                                                        </div>
                                                    </CardContent>
                                                </Card>

                                                <Card className="rounded-3xl p-6">
                                                    <CardHeader className="px-0 pt-0">
                                                        <CardTitle className="flex items-center gap-2">
                                                            <TrendingUp className="h-5 w-5" />
                                                            Análisis de Ventas
                                                        </CardTitle>
                                                        <CardDescription>
                                                            Rendimiento de tickets por evento
                                                        </CardDescription>
                                                    </CardHeader>
                                                    <CardContent className="px-0 space-y-4">
                                                        <div className="space-y-2">
                                                            <div className="flex justify-between text-sm">
                                                                <span>Rock en el Parque 2025</span>
                                                                <span className="font-medium">25%</span>
                                                            </div>
                                                            <Progress value={25} className="h-2 rounded-xl" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <div className="flex justify-between text-sm">
                                                                <span>Noche de Jazz</span>
                                                                <span className="font-medium">60%</span>
                                                            </div>
                                                            <Progress value={60} className="h-2 rounded-xl" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <div className="flex justify-between text-sm">
                                                                <span>Festival Electrónico</span>
                                                                <span className="font-medium">100%</span>
                                                            </div>
                                                            <Progress value={100} className="h-2 rounded-xl" />
                                                        </div>
                                                        <div className="space-y-2">
                                                            <div className="flex justify-between text-sm">
                                                                <span>Concierto Acústico</span>
                                                                <span className="font-medium">56%</span>
                                                            </div>
                                                            <Progress value={56} className="h-2 rounded-xl" />
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            </div>
                                        </motion.div>
                                    )}
                                </TabsContent>
                            </motion.div>
                        </AnimatePresence>
                    </Tabs>
                </main>
            </div>
        </div>
    )
}
