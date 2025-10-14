"use client"

import { useState, useEffect } from "react"
import { auth } from "./firebase"
import { signOut } from "firebase/auth"
import styles from "./dashboard-admin.module.css"
import { Eye, Heart, MessageCircle, X } from "lucide-react"
import logo from "../src/assets/madarij al-hikma logo_page-0001.jpg"
import { useTranslation } from "react-i18next"

function DashboardAdmin() {
  const { t, i18n } = useTranslation()
  const dateFormatOptions = { year: "numeric", month: "short", day: "numeric" }

  const [pendingUsers, setPendingUsers] = useState([])
  const [youtubeLink, setYoutubeLink] = useState("")
  const [videos, setVideos] = useState([])
  const [categories, setCategories] = useState([])
  const [activeTab, setActiveTab] = useState("requests")
  const [loading, setLoading] = useState(false)
  const [adminUserId, setAdminUserId] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const [videoTitle, setVideoTitle] = useState("")
  const [videoDescription, setVideoDescription] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [uploading, setUploading] = useState(false)

  const [newCategoryName, setNewCategoryName] = useState("")
  const [newCategoryDescription, setNewCategoryDescription] = useState("")
  const [addingCategory, setAddingCategory] = useState(false)

  const [isLikesModalOpen, setIsLikesModalOpen] = useState(false)
  const [isCommentsModalOpen, setIsCommentsModalOpen] = useState(false)
  const [videoLikes, setVideoLikes] = useState([])
  const [videoComments, setVideoComments] = useState([])

  const getCurrentAdminId = async () => {
    try {
      const user = auth.currentUser
      if (user) {
        const response = await fetch("http://localhost/sheikh-site/backend/get-admin-id.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        })
        const data = await response.json()
        if (data.success) {
          setAdminUserId(data.admin_id)
        }
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de l'ID admin:", error)
    }
  }

  const loadCategories = async () => {
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/get-categories.php")
      const data = await response.json()
      if (data.success) {
        setCategories(data.categories)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des catégories:", error)
    }
  }

  const addCategory = async () => {
    if (!newCategoryName.trim()) {
      alert(t("dashboardAdmin.alerts.enterCategoryName"))
      return
    }
    setAddingCategory(true)
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/add-category.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newCategoryName,
          description: newCategoryDescription,
        }),
      })
      const data = await response.json()
      if (data.success) {
        alert(t("dashboardAdmin.alerts.categorySuccess"))
        setNewCategoryName("")
        setNewCategoryDescription("")
        loadCategories()
      } else {
        alert(t("dashboardAdmin.alerts.error") + data.error)
      }
    } catch (error) {
      console.error("Erreur:", error)
      alert(t("dashboardAdmin.alerts.categoryError"))
    }
    setAddingCategory(false)
  }

  const deleteCategory = async (categoryId) => {
    if (confirm(t("dashboardAdmin.alerts.confirmDeleteCategory"))) {
      try {
        const response = await fetch("http://localhost/sheikh-site/backend/delete-category.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ categoryId }),
        })
        const data = await response.json()
        if (data.success) {
          alert(t("dashboardAdmin.alerts.categoryDeleteSuccess"))
          loadCategories()
        } else {
          alert(t("dashboardAdmin.alerts.error") + data.error)
        }
      } catch (error) {
        console.error("Erreur:", error)
        alert(t("dashboardAdmin.alerts.categoryDeleteError"))
      }
    }
  }

  const loadPendingRequests = async () => {
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/get-pending-users.php")
      const data = await response.json()
      if (data.success) {
        setPendingUsers(data.users)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des demandes:", error)
    }
  }

  const loadVideos = async () => {
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/get-videos.php")
      const data = await response.json()
      if (data.success) {
        setVideos(data.videos)
      }
    } catch (error) {
      console.error("Erreur lors du chargement des vidéos:", error)
    }
  }

  const sendApprovalEmail = async (userEmail, username) => {
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/send-approval-email.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          username: username,
        }),
      })
      const data = await response.json()
      if (!data.success) {
        console.error("Erreur lors de l'envoi de l'email:", data.error)
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi de l'email:", error)
    }
  }

  const approveUser = async (userId) => {
    setLoading(true)
    try {
      const user = pendingUsers.find((u) => u.id === userId)
      const response = await fetch("http://localhost/sheikh-site/backend/approve-user.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action: "approve" }),
      })
      const data = await response.json()
      if (data.success) {
        if (user) {
          await sendApprovalEmail(user.email, user.firstname + " " + user.lastname || user.username)
        }
        alert(t("dashboardAdmin.alerts.userApproved"))
        loadPendingRequests()
      } else {
        alert(t("dashboardAdmin.alerts.error") + data.error)
      }
    } catch (error) {
      console.error("Erreur:", error)
      alert(t("dashboardAdmin.alerts.approveError"))
    }
    setLoading(false)
  }

  const rejectUser = async (userId) => {
    setLoading(true)
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/approve-user.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, action: "reject" }),
      })
      const data = await response.json()
      if (data.success) {
        alert(t("dashboardAdmin.alerts.userRejected"))
        loadPendingRequests()
      } else {
        alert(t("dashboardAdmin.alerts.error") + data.error)
      }
    } catch (error) {
      console.error("Erreur:", error)
      alert(t("dashboardAdmin.alerts.rejectError"))
    }
    setLoading(false)
  }

  const extractYouTubeId = (url) => {
    const regExp = /(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    const match = url.match(regExp)
    return match ? match[1] : null
  }

  const uploadVideo = async () => {
    if (!youtubeLink || !videoTitle || !selectedCategory) {
      alert(t("dashboardAdmin.alerts.enterVideoInfo"))
      return
    }
    if (!adminUserId) {
      alert(t("dashboardAdmin.alerts.noAdminId"))
      return
    }
    setUploading(true)
    try {
      const response = await fetch("http://localhost/sheikh-site/backend/upload-video-link.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sheikh_id: adminUserId,
          title: videoTitle,
          description: videoDescription,
          youtube_link: youtubeLink,
          category_id: selectedCategory,
        }),
      })
      const data = await response.json()
      if (data.success) {
        alert(t("dashboardAdmin.alerts.videoSuccess"))
        setYoutubeLink("")
        setVideoTitle("")
        setVideoDescription("")
        setSelectedCategory("")
        loadVideos()
      } else {
        alert(t("dashboardAdmin.alerts.error") + data.error)
      }
    } catch (error) {
      console.error("Erreur upload:", error)
      alert(t("dashboardAdmin.alerts.videoError"))
    }
    setUploading(false)
  }

  const deleteVideo = async (videoId) => {
    if (confirm(t("dashboardAdmin.alerts.confirmDeleteVideo"))) {
      try {
        const response = await fetch("http://localhost/sheikh-site/backend/delete-video.php", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ video_id: videoId }),
        })
        const data = await response.json()
        if (data.success) {
          alert(t("dashboardAdmin.alerts.videoDeleteSuccess"))
          loadVideos()
        } else {
          alert(t("dashboardAdmin.alerts.error") + data.error)
        }
      } catch (error) {
        console.error("Erreur:", error)
        alert(t("dashboardAdmin.alerts.videoDeleteError"))
      }
    }
  }

  const openVideoPlayer = (video) => {
    setSelectedVideo(video)
    setIsVideoModalOpen(true)
  }

  const closeVideoPlayer = () => {
    setSelectedVideo(null)
    setIsVideoModalOpen(false)
  }

  const fetchVideoLikes = async (videoId) => {
    try {
      const response = await fetch(`http://localhost/sheikh-site/backend/get-video-likes.php?video_id=${videoId}`)
      const data = await response.json()
      if (data.success) {
        setVideoLikes(data.likes)
        setSelectedVideo(videos.find((v) => v.id === videoId))
        setIsLikesModalOpen(true)
      } else {
        console.error("Erreur lors du chargement des likes:", data.error)
        alert(t("dashboardAdmin.modal.likesError") + data.error)
      }
    } catch (error) {
      console.error("Erreur réseau lors du chargement des likes:", error)
      alert(t("dashboardAdmin.modal.networkErrorLikes"))
    }
  }

  const fetchVideoComments = async (videoId) => {
    try {
      const response = await fetch(`http://localhost/sheikh-site/backend/get-comments.php?video_id=${videoId}`)
      const data = await response.json()
      if (data.success) {
        setVideoComments(data.comments)
        setSelectedVideo(videos.find((v) => v.id === videoId))
        setIsCommentsModalOpen(true)
      } else {
        console.error("Erreur lors du chargement des commentaires:", data.error)
        alert(t("dashboardAdmin.modal.commentsError") + data.error)
      }
    } catch (error) {
      console.error("Erreur réseau lors du chargement des commentaires:", error)
      alert(t("dashboardAdmin.modal.networkErrorComments"))
    }
  }

  const handleLogout = async () => {
    try {
      await signOut(auth)
      window.location.href = "/"
    } catch (error) {
      console.error("Erreur lors de la déconnexion:", error)
    }
  }

  useEffect(() => {
    getCurrentAdminId()
    loadPendingRequests()
    loadVideos()
    loadCategories()
  }, [])

  return (
    <div className={styles.dashboardAdmin} dir={i18n.language === "ar" ? "rtl" : "ltr"}>
      <header className={styles.adminHeader}>
        <div className={styles.headerContent}>
          <div className={styles.logoContainer}>
            <img
              src={logo || "/placeholder.svg?height=60&width=60&query=islamic logo"}
              alt="Logo Sheikh"
              className={styles.logo}
            />
          </div>
          <h1>🕌 {t("dashboardAdmin.title")}</h1>
        </div>
        <button onClick={handleLogout} className={styles.logoutBtn}>
          {t("dashboardAdmin.logout")}
        </button>
      </header>

      <nav className={styles.adminNav}>
        <button className={activeTab === "requests" ? "active" : ""} onClick={() => setActiveTab("requests")}>
          📋 {t("dashboardAdmin.tabRequests")} ({pendingUsers.length})
        </button>
        <button className={activeTab === "categories" ? "active" : ""} onClick={() => setActiveTab("categories")}>
          📁 {t("dashboardAdmin.tabCategories")} ({categories.length})
        </button>
        <button className={activeTab === "videos" ? "active" : ""} onClick={() => setActiveTab("videos")}>
          🎥 {t("dashboardAdmin.tabVideos")} ({videos.length})
        </button>
      </nav>

      <main className={styles.adminContent}>
        {activeTab === "requests" && (
          <div>
            <h2>{t("dashboardAdmin.requests.pendingTitle")}</h2>
            {pendingUsers.length === 0 ? (
              <p className={styles.noRequests}>{t("dashboardAdmin.requests.noRequests")}</p>
            ) : (
              <div className={styles.requestsGrid}>
                {pendingUsers.map((user) => (
                  <div key={user.id} className={styles.requestCard}>
                    <div className={styles.userInfo}>
                      <h3>
                        👤 {user.firstname} {user.lastname} {user.username && `(${user.username})`}
                      </h3>
                      <p>📧 {user.email}</p>
                      {user.phone_number && <p>📞 {user.phone_number}</p>}
                      {user.city && <p>📍 {user.city}</p>}
                      <p>📅 {new Date(user.created_at).toLocaleDateString(i18n.language, dateFormatOptions)}</p>
                    </div>
                    <div className={styles.actionButtons}>
                      <button onClick={() => approveUser(user.id)} disabled={loading} className={styles.approveBtn}>
                        ✅ {t("dashboardAdmin.requests.approve")}
                      </button>
                      <button onClick={() => rejectUser(user.id)} disabled={loading} className={styles.rejectBtn}>
                        ❌ {t("dashboardAdmin.requests.reject")}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "categories" && (
          <div>
            <div>
              <h2>{t("dashboardAdmin.categories.addTitle")}</h2>
              <div className={styles.categoryForm}>
                <div className={styles.formGroup}>
                  <label>{t("dashboardAdmin.categories.nameLabel")}</label>
                  <input
                    type="text"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder={t("dashboardAdmin.categories.namePlaceholder")}
                    disabled={addingCategory}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>{t("dashboardAdmin.categories.descLabel")}</label>
                  <textarea
                    value={newCategoryDescription}
                    onChange={(e) => setNewCategoryDescription(e.target.value)}
                    placeholder={t("dashboardAdmin.categories.descPlaceholder")}
                    disabled={addingCategory}
                    rows="3"
                  />
                </div>
                <button
                  onClick={addCategory}
                  disabled={addingCategory || !newCategoryName.trim()}
                  className={styles.addCategoryBtn}
                >
                  {addingCategory
                    ? t("dashboardAdmin.categories.adding")
                    : "➕ " + t("dashboardAdmin.categories.addBtn")}
                </button>
              </div>
            </div>

            <div>
              <h2>{t("dashboardAdmin.categories.currentTitle")}</h2>
              {categories.length === 0 ? (
                <p className={styles.noCategories}>{t("dashboardAdmin.categories.noCategories")}</p>
              ) : (
                <div className={styles.categoriesGrid}>
                  {categories.map((category) => (
                    <div key={category.id} className={styles.categoryCard}>
                      <div className={styles.categoryInfo}>
                        <h3>{category.name}</h3>
                        <p>{category.description}</p>
                        <small>
                          📅 {new Date(category.created_at).toLocaleDateString(i18n.language, dateFormatOptions)}
                        </small>
                      </div>
                      <div className={styles.categoryActions}>
                        <button onClick={() => deleteCategory(category.id)} className={styles.deleteBtn}>
                          🗑️ {t("dashboardAdmin.delete")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "videos" && (
          <div>
            <div>
              <h2>{t("dashboardAdmin.videos.uploadTitle")}</h2>
              <div className={styles.uploadForm}>
                <div className={styles.formGroup}>
                  <label>{t("dashboardAdmin.videos.linkLabel")}</label>
                  <input
                    type="url"
                    value={youtubeLink}
                    onChange={(e) => setYoutubeLink(e.target.value)}
                    placeholder={t("dashboardAdmin.videos.linkPlaceholder")}
                    disabled={uploading}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>{t("dashboardAdmin.videos.titleLabel")}</label>
                  <input
                    type="text"
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder={t("dashboardAdmin.videos.titlePlaceholder")}
                    disabled={uploading}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>{t("dashboardAdmin.videos.categoryLabel")}</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    disabled={uploading}
                  >
                    <option value="">{t("dashboardAdmin.videos.selectCategory")}</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className={styles.formGroup}>
                  <label>{t("dashboardAdmin.videos.descLabel")}</label>
                  <textarea
                    value={videoDescription}
                    onChange={(e) => setVideoDescription(e.target.value)}
                    placeholder={t("dashboardAdmin.videos.descPlaceholder")}
                    disabled={uploading}
                    rows="3"
                  />
                </div>
                <button
                  onClick={uploadVideo}
                  disabled={uploading || !youtubeLink || !videoTitle || !selectedCategory}
                  className={styles.uploadBtn}
                >
                  {uploading ? t("dashboardAdmin.videos.saving") : "📤 " + t("dashboardAdmin.videos.saveBtn")}
                </button>
              </div>
            </div>

            <div>
              <h2>{t("dashboardAdmin.videos.currentTitle")}</h2>
              {videos.length === 0 ? (
                <p className={styles.noVideos}>{t("dashboardAdmin.videos.noVideos")}</p>
              ) : (
                <div className={styles.videosGrid}>
                  {videos.map((video) => (
                    <div key={video.id} className={styles.videoCard}>
                      <div className={styles.videoThumbnail} onClick={() => openVideoPlayer(video)}>
                        <img
                          src={`https://img.youtube.com/vi/${extractYouTubeId(video.video_path)}/mqdefault.jpg`}
                          alt={video.title}
                          style={{ width: "100%", height: "150px", objectFit: "cover" }}
                        />
                        <div className={styles.playButton}></div>
                      </div>
                      <div className={styles.videoInfo}>
                        <h3>{video.title}</h3>
                        <p>{video.description}</p>
                        <p>📁 {video.category_name}</p>
                        <small>
                          📅 {new Date(video.created_at).toLocaleDateString(i18n.language, dateFormatOptions)}
                        </small>

                        <div className={styles.videoStats}>
                          <div className={styles.statItem}>
                            <Eye className="w-4 h-4" />
                            <span>{video.views_count || 0}</span>
                          </div>
                          <div className={styles.statItem}>
                            <Heart className="w-4 h-4" />
                            <span>{video.likes_count || 0}</span>
                          </div>
                          <div className={styles.statItem}>
                            <MessageCircle className="w-4 h-4" />
                            <span>{video.comments_count || 0}</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.videoActions}>
                        <button onClick={() => openVideoPlayer(video)} className={styles.watchBtn}>
                          👁️ {t("dashboardAdmin.videos.watch")}
                        </button>
                        <button onClick={() => fetchVideoLikes(video.id)} className={styles.actionBtn}>
                          ❤️ {t("dashboardAdmin.videos.likes")}
                        </button>
                        <button onClick={() => fetchVideoComments(video.id)} className={styles.actionBtn}>
                          💬 {t("dashboardAdmin.videos.comments")}
                        </button>
                        <button onClick={() => deleteVideo(video.id)} className={styles.deleteBtn}>
                          🗑️ {t("dashboardAdmin.delete")}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {isVideoModalOpen && selectedVideo && (
          <div className={styles.videoModal} onClick={closeVideoPlayer}>
            <div className={styles.videoModalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>{selectedVideo.title}</h3>
                <button className={styles.closeBtn} onClick={closeVideoPlayer}>
                  <X />
                </button>
              </div>
              <div className={styles.videoPlayerContainer}>
                {selectedVideo.video_path &&
                (selectedVideo.video_path.includes("youtube.com") || selectedVideo.video_path.includes("youtu.be")) ? (
                  <iframe
                    width="100%"
                    height="400"
                    src={`https://www.youtube.com/embed/${extractYouTubeId(selectedVideo.video_path)}`}
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    title="YouTube Video"
                  ></iframe>
                ) : (
                  <div style={{ padding: "20px", textAlign: "center" }}>
                    <p>{t("dashboardAdmin.modal.cannotPlay")}</p>
                    <p>
                      {t("dashboardAdmin.modal.videoLink")}: {selectedVideo.video_path}
                    </p>
                  </div>
                )}
              </div>
              <div className={styles.videoDetails}>
                <p>
                  <strong>{t("dashboardAdmin.modal.description")}:</strong> {selectedVideo.description}
                </p>
                <p>
                  <strong>{t("dashboardAdmin.modal.category")}:</strong> {selectedVideo.category_name}
                </p>
                <p>
                  <strong>{t("dashboardAdmin.modal.uploadDate")}:</strong>{" "}
                  {new Date(selectedVideo.created_at).toLocaleDateString(i18n.language, dateFormatOptions)}
                </p>
              </div>
            </div>
          </div>
        )}

        {isLikesModalOpen && selectedVideo && (
          <div className={styles.modalOverlay} onClick={() => setIsLikesModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>{t("dashboardAdmin.modal.likesTitle", { title: selectedVideo.title })}</h3>
                <button className={styles.closeBtn} onClick={() => setIsLikesModalOpen(false)}>
                  <X />
                </button>
              </div>
              <div className={styles.modalBody}>
                {videoLikes.length === 0 ? (
                  <p>{t("dashboardAdmin.modal.noLikes")}</p>
                ) : (
                  <ul>
                    {videoLikes.map((like) => (
                      <li key={like.user_id} className={styles.modalListItem}>
                        {like.username} ({like.email})
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {isCommentsModalOpen && selectedVideo && (
          <div className={styles.modalOverlay} onClick={() => setIsCommentsModalOpen(false)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalHeader}>
                <h3>{t("dashboardAdmin.modal.commentsTitle", { title: selectedVideo.title })}</h3>
                <button className={styles.closeBtn} onClick={() => setIsCommentsModalOpen(false)}>
                  <X />
                </button>
              </div>
              <div className={styles.modalBody}>
                {videoComments.length === 0 ? (
                  <p>{t("dashboardAdmin.modal.noComments")}</p>
                ) : (
                  <ul>
                    {videoComments.map((comment) => (
                      <li key={comment.id} className={styles.modalListItem}>
                        <strong>{comment.username}:</strong> {comment.comment}
                        <br />
                        <small>
                          {new Date(comment.created_at).toLocaleDateString(i18n.language, dateFormatOptions)}
                        </small>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default DashboardAdmin
