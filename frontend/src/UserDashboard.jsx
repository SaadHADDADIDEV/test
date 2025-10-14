"use client"

import { useState, useEffect, useRef } from "react"
import { Heart, MessageCircle, Play, Eye, Search, X, User, Calendar } from "lucide-react"
import styles from "./userDashboard.module.css" 
import { useTranslation } from 'react-i18next'; // Import de la traduction
import InlineCommentsSection from "./InlineCommentsSection"

const UserDashboard = () => {
    // Initialisation de la traduction et de i18n
    const { t, i18n } = useTranslation(); 
    // Options de format de date pour éviter l'erreur RangeError
    const dateFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };

    const [videos, setVideos] = useState([])
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [selectedCategory, setSelectedCategory] = useState("")
    const [searchQuery, setSearchQuery] = useState("")

    const [currentUserId, setCurrentUserId] = useState(null)
    const [userInfo, setUserInfo] = useState(null)
    const [authLoading, setAuthLoading] = useState(true)
    const [userStatus, setUserStatus] = useState(null)

    const [currentVideoId, setCurrentVideoId] = useState(null)
    const [selectedVideoForPlayback, setSelectedVideoForPlayback] = useState(null)
    const [isVideoPlayerModalOpen, setIsVideoPlayerModalOpen] = useState(false)

    const scrollPositionRef = useRef(0)
    const viewsBeingAddedRef = useRef(new Set())

    useEffect(() => {
        checkAuth()
    }, [])

    // ✅ REMPLACER la fonction checkAuth par celle-ci:

const checkAuth = async () => {
  try {
    // ✅ Utiliser les clés cohérentes
    const firebaseUid = localStorage.getItem("firebaseUid")
    const localUserId = localStorage.getItem("localUserId")
    const userRole = localStorage.getItem("userRole")

    console.log("🔍 Vérification localStorage:", { firebaseUid, localUserId, userRole })

    // Si on a les données dans localStorage, on ne fait pas d'appel API
    if (localUserId && userRole === "user") {
      setCurrentUserId(Number(localUserId))
      setUserStatus("approved")
      setAuthLoading(false)
      console.log("✅ Utilisateur trouvé dans localStorage")
      return
    }

    // Sinon, vérifier via API
    if (!firebaseUid) {
      console.error("❌ Pas de Firebase UID trouvé")
      window.location.href = "/login"
      return
    }

    const response = await fetch("http://localhost/sheikh-site/backend/get-user-by-uid.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ uid: firebaseUid }),
    })

    const data = await response.json()
    console.log("📡 Réponse du serveur:", data)

    if (data.success) {
      setCurrentUserId(data.user_id)
      setUserInfo(data.user_info)
      setUserStatus(data.user_info.status)
      
      // ✅ Sauvegarder pour éviter les appels API futurs
      localStorage.setItem("localUserId", data.user_id)
      localStorage.setItem("userRole", data.user_info.role)
      
      setAuthLoading(false)
    } else {
      if (data.user_info?.status === "pending") {
        setCurrentUserId(null)
        setUserInfo(data.user_info)
        setUserStatus("pending")
        setAuthLoading(false)
      } else {
        console.error("❌ Authentification échouée:", data.error)
        localStorage.clear()
        window.location.href = "/login"
      }
    }
  } catch (error) {
    console.error("❌ Erreur lors de la vérification:", error)
    setAuthLoading(false)
    localStorage.clear()
    window.location.href = "/login"
  }
}
    useEffect(() => {
        if (currentUserId && (userStatus === "approved" || userStatus === "sheikh")) {
            loadCategories()
            loadVideos()
        }
    }, [currentUserId, userStatus, selectedCategory, searchQuery])

    const loadCategories = async () => {
        try {
            const response = await fetch("http://localhost/sheikh-site/backend/get-categories.php")
            const data = await response.json()
            if (data.success) {
                setCategories(data.categories)
            }
        } catch (error) {
            // Utiliser t() pour les logs si nécessaire, mais garder les clés pour l'instant
            console.error(t("userDashboard.errors.loadCategories"), error) 
        }
    }

    const loadVideos = async () => {
        if (!currentUserId) return

        setLoading(true)
        try {
            const params = new URLSearchParams({
                user_id: currentUserId,
                ...(selectedCategory && { category_id: selectedCategory }),
                ...(searchQuery && { search: searchQuery }),
            })
            const response = await fetch(`http://localhost/sheikh-site/backend/get-user-videos.php?${params}`)
            const data = await response.json()
            if (data.success) {
                setVideos(data.videos)
            } else {
                console.error(t("userDashboard.errors.serverError"), data.error)
            }
        } catch (error) {
            console.error(t("userDashboard.errors.loadVideos"), error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (scrollPositionRef.current !== 0) {
            requestAnimationFrame(() => {
                window.scrollTo(0, scrollPositionRef.current)
                scrollPositionRef.current = 0
            })
        }
    }, [videos])

    const toggleLike = async (videoId) => {
        if (!currentUserId) return

        scrollPositionRef.current = window.scrollY
        try {
            const response = await fetch("http://localhost/sheikh-site/backend/toggle-like.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    video_id: videoId,
                    user_id: currentUserId,
                }),
            })
            const data = await response.json()
            if (data.success) {
                setVideos(
                    videos.map((video) =>
                        video.id === videoId
                            ? {
                                ...video,
                                user_liked: data.action === "liked" ? "1" : "0",
                                likes_count: data.total_likes,
                            }
                            : video,
                    ),
                )
            }
        } catch (error) {
            console.error(t("userDashboard.errors.toggleLike"), error)
        }
    }

    const addView = async (videoId) => {
        if (!currentUserId) {
            console.warn(t("userDashboard.errors.cannotAddView"))
            return
        }

        if (viewsBeingAddedRef.current.has(videoId)) {
            console.log(t("userDashboard.errors.viewAlreadyAdding"), videoId)
            return
        }

        viewsBeingAddedRef.current.add(videoId)

        try {
            console.log(t("userDashboard.logs.attemptAddView", { videoId, currentUserId }))

            const response = await fetch("http://localhost/sheikh-site/backend/add-view.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    video_id: videoId,
                    user_id: currentUserId,
                }),
            })

            if (!response.ok) {
                const errorText = await response.text()
                console.error(`HTTP error! status: ${response.status}, response: ${errorText}`)
                return
            }

            const data = await response.json()
            console.log("Response from add-view.php:", data)

            if (data.success && data.new_views_count !== undefined) {
                setVideos((prevVideos) => {
                    return prevVideos.map((video) => {
                        if (video.id === videoId) {
                            console.log(t("userDashboard.logs.updateViews", { videoId, current: video.views_count, new: data.new_views_count }))
                            return {
                                ...video,
                                views_count: data.new_views_count,
                            }
                        }
                        return video
                    })
                })
            } else {
                console.error(t("userDashboard.errors.viewRecordFailed"), data.error || "Unknown error", data)
            }
        } catch (error) {
            console.error(t("userDashboard.errors.addView"), error)
        } finally {
            setTimeout(() => {
                viewsBeingAddedRef.current.delete(videoId)
            }, 1000)
        }
    }

    const openInlineComments = async (videoId) => {
        setCurrentVideoId(videoId)
    }

    const closeInlineComments = () => {
        setCurrentVideoId(null)
    }

    const handleSearch = () => {
        loadVideos()
    }

    const formatDate = (dateString) => {
        const date = new Date(dateString)
        // Utilisation de la langue courante de i18n
        return date.toLocaleDateString(i18n.language, dateFormatOptions) 
    }

    const extractYouTubeId = (url) => {
        const regExp = /(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
        const match = url.match(regExp)
        return match ? match[1] : null
    }

    const openVideoPlayerModal = (video) => {
        console.log("Opening video player for video:", video.id)
        setSelectedVideoForPlayback(video)
        setIsVideoPlayerModalOpen(true)

        setTimeout(() => {
            addView(video.id)
        }, 100)
    }

    const closeVideoPlayerModal = () => {
        setSelectedVideoForPlayback(null)
        setIsVideoPlayerModalOpen(false)
    }

    const handleLogout = () => {
        localStorage.removeItem("firebase_uid")
        window.location.href = "/login"
    }

    const addCommentToVideo = (videoId) => {
        setVideos((prevVideos) =>
            prevVideos.map((video) =>
                video.id === videoId ? { ...video, comments_count: Number.parseInt(video.comments_count) + 1 } : video,
            ),
        )
    }

    const VideoCard = ({ video }) => {
        const youtubeId = extractYouTubeId(video.video_path)
        const thumbnailUrl = youtubeId
            ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
            : "/placeholder.svg?height=360&width=480"

        return (
            <div className={styles.videoCard}>
                <div className={styles.videoThumbnail}>
                    <img
                        src={thumbnailUrl || "/placeholder.svg"}
                        alt={t("userDashboard.videoCard.thumbnailAlt", { title: video.title })}
                        className={styles.thumbnailImage}
                    />
                    <div
                        className={styles.playOverlay}
                        onClick={() => {
                            openVideoPlayerModal(video)
                        }}
                    >
                        <div className={styles.playButton}>
                            <Play />
                        </div>
                    </div>
                </div>
                <div className={styles.videoContent}>
                    <h3>{video.title}</h3>
                    <div className={styles.videoMeta}>
                        <div>
                            <User className="w-4 h-4" /> 
                            <span>{video.sheikh_name}</span>
                        </div>
                        <div>
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(video.created_at)}</span>
                        </div>
                    </div>
                    <div className={styles.videoStats}>
                        <div>
                            <Eye className="w-4 h-4" />
                            <span>{video.views_count}</span>
                        </div>
                        <div>
                            <Heart className="w-4 h-4" />
                            <span>{video.likes_count}</span>
                        </div>
                        <div>
                            <MessageCircle className="w-4 h-4" />
                            <span>{video.comments_count}</span>
                        </div>
                    </div>
                    <div className={styles.videoActions}>
                        <button
                            onClick={() => toggleLike(video.id)}
                            className={`${styles.actionButton} ${styles.likeButton} ${video.user_liked === "1" ? styles.liked : ""}`}
                            title={t("userDashboard.videoCard.likeTitle")}
                        >
                            <Heart className={`w-4 h-4 ${video.user_liked === "1" ? "fill-current" : ""}`} />
                            {t("userDashboard.videoCard.like")}
                        </button>
                        <button
                            onClick={() => openInlineComments(video.id)}
                            className={`${styles.actionButton} ${styles.commentButton}`}
                            title={t("userDashboard.videoCard.commentTitle")}
                        >
                            <MessageCircle className="w-4 h-4" />
                            {t("userDashboard.videoCard.comment")}
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    const VideoPlayerModal = () => {
        if (!selectedVideoForPlayback) return null
        const youtubeId = extractYouTubeId(selectedVideoForPlayback.video_path)
        return (
            <div className={`${styles.videoPlayerModalOverlay} ${isVideoPlayerModalOpen ? "" : styles.hidden}`}>
                <div className={styles.videoPlayerModalContent} onClick={(e) => e.stopPropagation()}>
                    <div className={styles.modalHeader}>
                        <h3>{selectedVideoForPlayback.title}</h3>
                        <button onClick={closeVideoPlayerModal} className={styles.videoPlayerCloseButton}>
                            <X />
                        </button>
                    </div>
                    <div className={styles.videoPlayerContainer}>
                        {youtubeId ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                title={selectedVideoForPlayback.title}
                            ></iframe>
                        ) : (
                            <div className={styles.videoPlayerError}>
                                <p>{t("userDashboard.modal.cannotPlay")}</p>
                                <p>{t("userDashboard.modal.videoLink")}: {selectedVideoForPlayback.video_path}</p>
                            </div>
                        )}
                    </div>
                    <div className={styles.videoDetailsSection}>
                        <p>
                            <strong>{t("userDashboard.modal.description")}:</strong> {selectedVideoForPlayback.description || t("userDashboard.modal.noDescription")}
                        </p>
                        <p>
                            <strong>{t("userDashboard.modal.sheikh")}:</strong> {selectedVideoForPlayback.sheikh_name}
                        </p>
                        <p>
                            <strong>{t("userDashboard.modal.category")}:</strong> {selectedVideoForPlayback.category_name}
                        </p>
                        <p>
                            <strong>{t("userDashboard.modal.uploadDate")}:</strong> {formatDate(selectedVideoForPlayback.created_at)}
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    if (authLoading) {
        return (
            <div className={styles.userDashboardContainer}>
                <div className={styles.loadingState}>
                    <div className={styles.loadingSpinner}></div>
                    <p>{t("userDashboard.loading.auth")}</p>
                </div>
            </div>
        )
    }

    if (userStatus === "pending") {
        return (
            <div className={styles.userDashboardContainer}>
                <div className={styles.contentWrapper}>
                    {/* Header with Logo for Pending State */}
                    <div className={styles.academyHeader}>
                        <div className={styles.academyInfo}>
                            <img
                                src="../src/assets/madarij al-hikma logo_page-0001.jpg"
                                alt={t("appName")}
                                className={styles.academyLogo}
                            />
                            <div className={styles.academyText}>
                                <h1 className={styles.academyTitle}>{t("appName")}</h1>
                                <p className={styles.academySubtitle}>{t("userDashboard.pending.subtitle")}</p>
                            </div>
                        </div>

                        <div className={styles.pendingSection}>
                            <div className={styles.pendingIcon}>🕐</div>
                            <h2>{t("userDashboard.pending.title")}</h2>
                            <p>{t("userDashboard.pending.text1")}</p>
                            <p>{t("userDashboard.pending.text2")}</p>
                            <div className={styles.pendingQuote}>
                                <p>"{t("userDashboard.pending.quote")}"</p>
                                <span>- {t("userDashboard.pending.quoteSource")}</span>
                            </div>
                            <button onClick={handleLogout} className={styles.secondaryBtn}>
                                {t("dashboardAdmin.logout")} {/* Réutilise la clé de déconnexion */}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (!currentUserId) {
        return (
            <div className={styles.userDashboardContainer}>
                <div className={styles.emptyState}>
                    <div className={styles.icon}>🔒</div>
                    <p>{t("userDashboard.errors.notLoggedIn")}</p>
                </div>
            </div>
        )
    }

    return (
        // Utiliser la traduction pour déterminer la direction du texte (RTL pour l'Arabe)
        <div className={styles.userDashboardContainer} dir={i18n.language === 'ar' ? "rtl" : "ltr"}>
            <div className={`${styles.container} mx-auto px-4 py-8`}>
                {/* Academy Header with Logo */}
                <div className={styles.academyHeader}>
                    <div className={styles.academyInfo}>
                        <img
                            src="../src/assets/madarij al-hikma logo_page-0001.jpg"
                            alt={t("appName")}
                            className={styles.academyLogo}
                        />
                        <div className={styles.academyText}>
                            <h1 className={styles.academyTitle}>{t("appName")}</h1>
                            <p className={styles.academySubtitle}>{t("userDashboard.header.subtitle")}</p>
                        </div>
                    </div>

                    {/* Welcome Message */}
                    <div className={styles.welcomeMessage}>
                        <p className={styles.welcomeMain}>{t("userDashboard.header.welcomeMain")}</p>
                        <p className={styles.welcomeSub}>{t("userDashboard.header.welcomeSub")}</p>
                        <div className={styles.islamicQuote}>
                            <p>{t("userDashboard.header.hadith")}</p>
                            <span className={styles.hadithSource}>- {t("userDashboard.header.hadithSource")}</span>
                        </div>
                    </div>
                </div>

                {/* User Info Section */}
                <div className={styles.userInfoSection}>
                    <div className={styles.userInfoContent}>
                        <User className="w-5 h-5" />
                        {/* Utilisation de t('userDashboard.userInfo.greeting') et le nom de l'utilisateur */}
                        <span>{t("userDashboard.userInfo.greeting")} {userInfo?.name || t("userDashboard.userInfo.defaultName")}</span>
                        <div className={styles.userBadge}>
                        </div>
                    </div>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        {t("dashboardAdmin.logout")}
                    </button>
                </div>

                {/* Dashboard Header */}
                <div className={styles.dashboardHeader}>
                    <h1>{t("userDashboard.content.libraryTitle")}</h1>
                    <p>{t("userDashboard.content.librarySubtitle")}</p>
                </div>

                {/* Filters Section */}
                <div className={styles.filtersSection}>
                    <div className={styles.filterGroup}>
                        <label>{t("userDashboard.filters.category")}</label>
                        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                            <option value="">{t("userDashboard.filters.allCategories")}</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className={styles.filterGroup}>
                        <label>{t("userDashboard.filters.search")}</label>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t("userDashboard.filters.searchPlaceholder")}
                            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                        />
                    </div>
                    <button onClick={handleSearch} className={styles.filterButton}>
                        <Search />
                        {t("userDashboard.filters.searchButton")}
                    </button>
                </div>

                {/* Content */}
                {loading ? (
                    <div className={styles.loadingState}>
                        <div className={styles.loadingSpinner}></div>
                        <p>{t("userDashboard.loading.videos")}</p>
                    </div>
                ) : videos.length > 0 ? (
                    <div className={styles.videosGrid}>
                        {videos.map((video) => (
                            <VideoCard key={video.id} video={video} />
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyState}>
                        <div className={styles.icon}>📚</div>
                        <h3>{t("userDashboard.empty.title")}</h3>
                        <p>{t("userDashboard.empty.text1")}</p>
                        <p className={styles.emptyStateQuote}>"{t("userDashboard.empty.quote")}"</p>
                    </div>
                )}

                {/* Comments Section */}
                {currentVideoId && (
                    <InlineCommentsSection
                        currentVideoId={currentVideoId}
                        videos={videos}
                        userId={currentUserId}
                        userInfo={userInfo}
                        closeComments={closeInlineComments}
                        addCommentToVideo={addCommentToVideo}
                    />
                )}

                {/* Video Player Modal */}
                <VideoPlayerModal />
            </div>
        </div>
    )
}

export default UserDashboard