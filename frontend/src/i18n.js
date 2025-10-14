import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  ar: {
    translation: {
      appName: "معهد مدارج الحكمة للعلوم الشرعية",
      login: "تسجيل الدخول",
      register: "إنشاء حساب جديد",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      username: "اسم المستخدم",
      back: "رجوع",
      googleLogin: "تسجيل الدخول باستخدام Google",
      or: "أو",
      pendingApproval: "في انتظار الموافقة",
      approvalRequest: "طلبك قيد المراجعة من قبل الإدارة",
      approvalNotification: "سيتم إشعارك عبر البريد الإلكتروني عند الموافقة على حسابك",
      loginWithEmail: "تسجيل الدخول بالبريد الإلكتروني",
      loginBtn: "تسجيل الدخول", 
      registerBtn: "تسجيل", 
      backToLogin: "العودة لتسجيل الدخول",
      createSheikhAccount: "إنشاء حساب الشيخ (مؤقت)",
      // Clés d'erreurs et de messages de base
      unknownUserStatus: "حالة المستخدم غير معروفة.",
      serverError: "خطأ من الخادم: ",
      unknown: "غير معروف",
      connectionError: "خطأ في الاتصال",
      serverStatus: "الخادم رد بالحالة",
      checkConsole: "تحقق من وحدة التحكم للمزيد من التفاصيل.",
      serverNonJsonError: "خطأ: الخادم لا يعود بـ JSON. تحقق de la console.",
      serverJsonParseError: "خطأ من الخادم: الرد ليس بتنسيق JSON صحيح",
      googleLoginError: "حدث خطأ أثناء تسجيل الدخول باستخدام Google.",
      defaultUsername: "مستخدم",
      registrationSuccess: "تم التسجيل بنجاح! يرجى التحقق من بريدك الإلكتروني قبل تسجيل الدخول.",
      registrationError: "خطأ أثناء التسجيل: ",
      verifyEmail: "يرجى التحقق من بريدك الإلكتروني قبل تسجيل الدخول.",
      invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      loginError: "خطأ أثناء تسجيل الدخول: ",
      
      // =======================================================================
      // NOUVELLES CLÉS DU DASHBOARD UTILISATEUR (ARABE)
      // =======================================================================
      userDashboard: {
          header: {
              subtitle: "منصة تعليمية شاملة للعلوم الشرعية والدراسات الإسلامية",
              welcomeMain: "🌟 أهلاً وسهلاً بك في معهد مدارج الحكمة للعلوم الشرعية 🌟",
              welcomeSub: "\"وقل رب زدني علماً\" - رحلة مباركة في طلب العلم الشرعي",
              hadith: "قال رسول الله ﷺ: \"من سلك طريقاً يلتمس فيه علماً، سهل الله له به طريقاً إلى الجنة\"",
              hadithSource: "رواه مسلم",
          },
          userInfo: {
              greeting: "السلام عليكم",
              defaultName: "طالب العلم",
          },
          content: {
              libraryTitle: "🎬 مكتبة الدروس والمحاضرات الشرعية",
              librarySubtitle: "تصفح واستمتع بالمحتوى التعليمي المتنوع من علماء وطلبة العلم",
          },
          filters: {
              category: "الفئة",
              allCategories: "جميع الفئات",
              search: "البحث",
              searchPlaceholder: "ابحث في العنوان أو الوصف...",
              searchButton: "بحث",
          },
          loading: {
              auth: "جاري التحقق من الهوية...",
              videos: "جاري تحميل الفيديوهات...",
          },
          pending: {
              subtitle: "منصة تعليمية شاملة للعلوم الشرعية والدراسات الإسلامية",
              title: "بارك الله فيك - طلبك قيد المراجعة",
              text1: "نحن نراجع طلب انضمامك إلى معهد مدارج الحكمة",
              text2: "سيتم إشعارك عبر البريد الإلكتروني عند الموافقة على حسابك إن شاء الله",
              quote: "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ",
              quoteSource: "سورة النحل",
          },
          empty: {
              title: "لا توجد دروس متاحة حالياً",
              text1: "نعمل على إضافة المزيد من المحتوى التعليمي القيم",
              quote: "اطلبوا العلم من المهد إلى اللحد",
          },
          videoCard: {
              thumbnailAlt: "صورة مصغرة لـ {{title}}",
              likeTitle: "أعجبني",
              like: "إعجاب",
              commentTitle: "التعليقات",
              comment: "تعليق",
          },
          modal: {
              cannotPlay: "لا يمكن تشغيل هذا الفيديو. الرابط غير صالح أو غير مدعوم.",
              videoLink: "رابط الفيديو",
              description: "الوصف",
              noDescription: "لا يوجد وصف.",
              sheikh: "الشيخ",
              category: "الفئة",
              uploadDate: "تاريخ الرفع",
          },
          errors: {
              loadCategories: "خطأ في تحميل الفئات:",
              serverError: "خطأ في الخادم:",
              loadVideos: "خطأ في تحميل الفيديوهات:",
              toggleLike: "خطأ في الإعجاب:",
              cannotAddView: "لا يمكن إضافة مشاهدة: currentUserId غير موجود.",
              viewAlreadyAdding: "المشاهدة قيد الإضافة بالفعل للفيديو:",
              viewRecordFailed: "فشل في تسجيل المشاهدة أو الحصول على العدد الجديد:",
              addView: "خطأ في إضافة المشاهدة:",
              notLoggedIn: "يجب تسجيل الدخول للوصول إلى هذه الصفحة",
          },
      },
      // =======================================================================
      // CLÉS DU DASHBOARD ADMIN (ARABE)
      // =======================================================================
      dashboardAdmin: {
        title: "لوحة تحكم المشرف",
        logout: "تسجيل الخروج",
        delete: "حذف",
        tabRequests: "طلبات الانضمام",
        tabCategories: "التصنيفات",
        tabVideos: "مقاطع الفيديو",
        // Requêtes
        requests: {
          pendingTitle: "الطلبات المعلقة",
          noRequests: "لا توجد طلبات معلقة حاليًا.",
          approve: "موافقة",
          reject: "رفض",
        },
        // Catégories
        categories: {
          addTitle: "إضافة تصنيف جديد",
          nameLabel: "اسم التصنيف",
          namePlaceholder: "أدخل اسم التصنيف",
          descLabel: "الوصف",
          descPlaceholder: "أدخل وصفًا موجزًا للتصنيف",
          adding: "جاري الإضافة...",
          addBtn: "إضافة تصنيف",
          currentTitle: "التصنيفات الحالية",
          noCategories: "لم تتم إضافة أي تصنيفات بعد.",
        },
        // Vidéos
        videos: {
          uploadTitle: "تحميل رابط فيديو",
          linkLabel: "رابط يوتيوب",
          linkPlaceholder: "الصق رابط فيديو يوتيوب هنا...",
          titleLabel: "عنوان الفيديو",
          titlePlaceholder: "عنوان الدرس/الفيديو",
          categoryLabel: "التصنيف",
          selectCategory: "اختر تصنيفًا...",
          descLabel: "الوصف",
          descPlaceholder: "أدخل وصفًا موجزًا للفيديو",
          saving: "جاري الحفظ...",
          saveBtn: "حفظ الفيديو",
          currentTitle: "مقاطع الفيديو الحالية",
          noVideos: "لم تتم إضافة أي مقاطع فيديو بعد.",
          watch: "مشاهدة",
          likes: "الإعجابات",
          comments: "التعليقات",
        },
        // Modale et Alertes
        modal: {
          likesTitle: "إعجابات الفيديو: {{title}}",
          noLikes: "لا توجد إعجابات لهذا الفيديو.",
          commentsTitle: "تعليقات الفيديو: {{title}}",
          noComments: "لا توجد تعليقات لهذا الفيديو.",
          cannotPlay: "لا يمكن تشغيل الفيديو مباشرة.",
          videoLink: "رابط الفيديو",
          description: "الوصف",
          category: "التصنيف",
          uploadDate: "تاريخ التحميل",
          likesError: "خطأ في تحميل الإعجابات: ",
          networkErrorLikes: "خطأ في الشبكة أثناء تحميل الإعجابات.",
          commentsError: "خطأ في تحميل التعليقات: ",
          networkErrorComments: "خطأ في الشبكة أثناء تحميل التعليقات.",
        },
        alerts: {
          enterCategoryName: "الرجاء إدخال اسم التصنيف.",
          categorySuccess: "تم إضافة التصنيف بنجاح.",
          error: "خطأ: ",
          categoryError: "حدث خطأ أثناء إضافة التصنيف.",
          confirmDeleteCategory: "هل أنت متأكد أنك تريد حذف هذا التصنيف؟",
          categoryDeleteSuccess: "تم حذف التصنيف بنجاح.",
          categoryDeleteError: "حدث خطأ أثناء حذف التصنيف.",
          userApproved: "تمت الموافقة على المستخدم بنجاح.",
          approveError: "حدث خطأ أثناء الموافقة على المستخدم.",
          userRejected: "تم رفض طلب المستخدم بنجاح.",
          rejectError: "حدث خطأ أثناء رفض المستخدم.",
          enterVideoInfo: "الرجاء إدخال رابط وعنوان وتصنيف الفيديو.",
          noAdminId: "لم يتم العثور على مُعرف المشرف.",
          videoSuccess: "تم تحميل رابط الفيديو بنجاح.",
          videoError: "حدث خطأ أثناء تحميل الفيديو.",
          confirmDeleteVideo: "هل أنت متأكد أنك تريد حذف هذا الفيديو؟",
          videoDeleteSuccess: "تم حذف الفيديو بنجاح.",
          videoDeleteError: "حدث خطأ أثناء حذف الفيديو.",
        },
      },
    },
  },
  fr: {
    translation: {
      appName: "Institut Madarij Al-Hikma des sciences religieuses",
      login: "Connexion",
      register: "Créer un compte",
      email: "Email",
      password: "Mot de passe",
      username: "Nom d'utilisateur",
      back: "Retour",
      googleLogin: "Connexion avec Google",
      or: "ou",
      pendingApproval: "En attente d'approbation",
      approvalRequest: "Votre demande est en cours d'examen par l'administration",
      approvalNotification: "Vous serez notifié par email lorsque votre compte sera approuvé",
      loginWithEmail: "Connexion par Email",
      loginBtn: "Se connecter", 
      registerBtn: "S'inscrire", 
      backToLogin: "Retour à la connexion",
      createSheikhAccount: "Créer le compte Sheikh (temporaire)",
      // Clés d'erreurs et de messages de base
      unknownUserStatus: "Statut utilisateur inconnu.",
      serverError: "Erreur du serveur: ",
      unknown: "Inconnu",
      connectionError: "Erreur de connexion",
      serverStatus: "Le serveur a répondu avec le statut",
      checkConsole: "Vérifiez la console pour plus de détails.",
      serverNonJsonError: "Erreur: Le serveur ne retourne pas de JSON. Vérifiez la console.",
      serverJsonParseError: "Erreur du serveur: La réponse n'est pas un JSON valide",
      googleLoginError: "Une erreur est survenue lors de la connexion avec Google.",
      defaultUsername: "Utilisateur",
      registrationSuccess: "Inscription réussie ! Veuillez vérifier votre email avant de vous connecter.",
      registrationError: "Erreur lors de l'inscription: ",
      verifyEmail: "Veuillez vérifier votre email avant de vous connecter.",
      invalidCredentials: "Email ou mot de passe incorrect.",
      loginError: "Erreur lors de la connexion: ",

      // =======================================================================
      // CLÉS DU DASHBOARD UTILISATEUR (FRANÇAIS)
      // CORRECTION DES ERREURS DE SYNTAXE ET DES UNICODES
      // =======================================================================
      userDashboard: {
        header: {
            subtitle: "Plateforme éducative complète pour les sciences religieuses et les études islamiques",
            welcomeMain: "🌟 Bienvenue à l'Institut Madarij Al-Hikma des sciences religieuses 🌟",
            // Citation Coranique
            // Correction des guillemets doubles et placement correct de l'Original
            welcomeSub: "\"Et dis : Seigneur, augmente mes connaissances\" - Un voyage béni dans la recherche de la science religieuse (\u202BOriginal: \"وقل رب زدني علماً\")\u202C", 
            // Hadith
            // Correction des guillemets doubles et placement correct de l'Original
            hadith: "Le Prophète ﷺ a dit: \"Celui qui emprunte un chemin pour y chercher une science, Allah lui facilite par cela un chemin vers le Paradis.\" (\u202BOriginal: قال رسول الله ﷺ: \"من سلك طريقاً يلتمس فيه علماً، سهل الله له به طريقاً إلى الجنة\")\u202C",
            // Source du Hadith
            hadithSource: "Rapporté par Muslim (\u202Bالأصل: رواه مسلم)\u202C",
        },
        userInfo: {
            greeting: "Assalamu 'alaykum",
            defaultName: "Chercheur de science",
        },
        content: {
            libraryTitle: "🎬 Bibliothèque des Cours et Conférences Islamiques",
            librarySubtitle: "Parcourez et profitez du contenu éducatif diversifié des savants et des étudiants en science",
        },
        filters: {
            category: "Catégorie",
            allCategories: "Toutes les Catégories",
            search: "Recherche",
            searchPlaceholder: "Recherchez par titre ou description...",
            searchButton: "Rechercher",
        },
        loading: {
            auth: "Vérification de l'identité en cours...",
            videos: "Chargement des vidéos en cours...",
        },
        pending: {
            subtitle: "Plateforme éducative complète pour les sciences religieuses et les études islamiques",
            title: "Barak Allahu fik - Votre demande est en cours de révision",
            text1: "Nous examinons votre demande d'adhésion à l'Institut Madarij Al-Hikma",
            text2: "Vous serez notifié par email lorsque votre compte sera approuvé In sha Allah",
            // Verset Coranique
            quote: "Endure, ton endurance ne dépend que d'Allah (\u202Bالأصل: وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ)\u202C", 
            // Source
            quoteSource: "Sourate An-Nahl (\u202Bالأصل: سورة النحل)\u202C", 
        },
        empty: {
            title: "Aucun cours disponible actuellement",
            text1: "Nous travaillons à ajouter plus de contenu éducatif précieux",
            quote: "Cherchez la science du berceau à la tombe",
        },
        videoCard: {
            thumbnailAlt: "Vignette pour {{title}}",
            likeTitle: "J'aime",
            like: "J'aime",
            commentTitle: "Commentaires",
            comment: "Commenter",
        },
        modal: {
            cannotPlay: "Impossible de lire cette vidéo. Le lien est invalide ou non pris en charge.",
            videoLink: "Lien de la vidéo",
            description: "Description",
            noDescription: "Aucune description.",
            sheikh: "Sheikh",
            category: "Catégorie",
            uploadDate: "Date de téléversement",
        },
        errors: {
            loadCategories: "Erreur lors du chargement des catégories:",
            serverError: "Erreur côté serveur:",
            loadVideos: "Erreur lors du chargement des vidéos:",
            toggleLike: "Erreur lors du like:",
            cannotAddView: "Impossible d'ajouter une vue : currentUserId est nul.",
            viewAlreadyAdding: "Vue déjà en cours d'ajout pour la vidéo:",
            viewRecordFailed: "Échec de l'enregistrement de la vue ou de l'obtention du nouveau compte:",
            addView: "Erreur lors de l'ajout de la vue:",
            notLoggedIn: "Vous devez être connecté pour accéder à cette page",
        },
      },
      // =======================================================================
      // CLÉS DU DASHBOARD ADMIN (FRANÇAIS)
      // =======================================================================
      dashboardAdmin: {
        title: "Tableau de Bord Administrateur",
        logout: "Déconnexion",
        delete: "Supprimer",
        tabRequests: "Demandes d'adhésion",
        tabCategories: "Catégories",
        tabVideos: "Vidéos",
        // Requêtes
        requests: {
          pendingTitle: "Demandes en Attente",
          noRequests: "Aucune demande en attente actuellement.",
          approve: "Approuver",
          reject: "Rejeter",
        },
        // Catégories
        categories: {
          addTitle: "Ajouter une Nouvelle Catégorie",
          nameLabel: "Nom de la Catégorie",
          namePlaceholder: "Entrez le nom de la catégorie",
          descLabel: "Description",
          descPlaceholder: "Entrez une brève description de la catégorie",
          adding: "Ajout en cours...",
          addBtn: "Ajouter la Catégorie",
          currentTitle: "Catégories Actuelles",
          noCategories: "Aucune catégorie ajoutée pour le moment.",
        },
        // Vidéos
        videos: {
          uploadTitle: "Téléverser un Lien Vidéo",
          linkLabel: "Lien YouTube",
          linkPlaceholder: "Collez le lien de la vidéo YouTube ici...",
          titleLabel: "Titre de la Vidéo",
          titlePlaceholder: "Titre du Dars/Vidéo",
          categoryLabel: "Catégorie",
          selectCategory: "Sélectionnez une catégorie...",
          descLabel: "Description",
          descPlaceholder: "Entrez une brève description de la vidéo",
          saving: "Sauvegarde en cours...",
          saveBtn: "Enregistrer la Vidéo",
          currentTitle: "Vidéos Actuelles",
          noVideos: "Aucune vidéo ajoutée pour le moment.",
          watch: "Regarder",
          likes: "J'aime",
          comments: "Commentaires",
        },
        // Modale et Alertes
        modal: {
          likesTitle: "Likes pour la vidéo : {{title}}",
          noLikes: "Aucun 'J'aime' pour cette vidéo.",
          commentsTitle: "Commentaires pour la vidéo : {{title}}",
          noComments: "Aucun commentaire pour cette vidéo.",
          cannotPlay: "Impossible de lire la vidéo directement.",
          videoLink: "Lien de la vidéo",
          description: "Description",
          category: "Catégorie",
          uploadDate: "Date de téléversement",
          likesError: "Erreur lors du chargement des J'aime : ",
          networkErrorLikes: "Erreur réseau lors du chargement des J'aime.",
          commentsError: "Erreur lors du chargement des commentaires : ",
          networkErrorComments: "Erreur réseau lors du chargement des commentaires.",
        },
        alerts: {
          enterCategoryName: "Veuillez entrer le nom de la catégorie.",
          categorySuccess: "Catégorie ajoutée avec succès.",
          error: "Erreur : ",
          categoryError: "Une erreur est survenue lors de l'ajout de la catégorie.",
          confirmDeleteCategory: "Êtes-vous sûr de vouloir supprimer cette catégorie ?",
          categoryDeleteSuccess: "Catégorie supprimée avec succès.",
          categoryDeleteError: "Une erreur est survenue lors de la suppression de la catégorie.",
          userApproved: "Utilisateur approuvé avec succès.",
          approveError: "Une erreur est survenue lors de l'approbation de l'utilisateur.",
          userRejected: "Demande utilisateur rejetée avec succès.",
          rejectError: "Une erreur est survenue lors du rejet de l'utilisateur.",
          enterVideoInfo: "Veuillez entrer le lien, le titre et la catégorie de la vidéo.",
          noAdminId: "L'ID de l'administrateur est introuvable.",
          videoSuccess: "Lien vidéo téléversé avec succès.",
          videoError: "Une erreur est survenue lors du téléversement de la vidéo.",
          confirmDeleteVideo: "Êtes-vous sûr de vouloir supprimer cette vidéo ?",
          videoDeleteSuccess: "Vidéo supprimée avec succès.",
          videoDeleteError: "Une erreur est survenue lors de la suppression de la vidéo.",
        },
      },
    },
  },
};

const getInitialLanguage = () => {
  if (typeof window !== "undefined") {
    // La persistance de la langue est gérée ici via localStorage
    return localStorage.getItem("lang") || "ar"; 
  }
  return "ar";
};

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: "ar",
  interpolation: {
    escapeValue: false,
  },
});

i18n.on("languageChanged", (lng) => {
  if (typeof window !== "undefined") {
    // Mise à jour de la direction (RTL/LTR)
    document.documentElement.dir = lng === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lng;
    // Sauvegarde dans localStorage
    localStorage.setItem("lang", lng); 
  }
});

if (typeof window !== "undefined") {
  document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = i18n.language;
}

export default i18n;