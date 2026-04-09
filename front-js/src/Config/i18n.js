import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
  translation: {
    "welcome": "Welcome to our application",
    "upload": {
      "videosTitle": "Videos",
      "audioTitle": "Audio",
      "insertVideo": "Insert your video",
      "insertAudio": "Insert your audio file",
      "uploadButton": "UPLOAD",
      "iframe_usage": "The iframe of your multiview video will only be usable on a merchant website.",
      "modalLabel": "My Popup",
      "termsTitle": "Terms and Conditions",
      "introductionText": "The site www.spltchr.dev (the 'Platform')...",
      "accept": "Accept",
      "decline": "Decline",
      "alert": {
        "video": "Please upload a video.",
        "audio": "Please upload an audio file.",
        "videoSize": "Video size must not exceed 70 MB.",
        "audioSize": "Audio size must not exceed 20 MB."
      },
      "articles": {
        "introduction": "The site www.spltchr.dev (hereinafter the 'Platform') is a SaaS service for hosting and creating multi-view videos operated by Weaverize. These terms and conditions are aimed at defining the terms of access and use of the services.",
        "title": "Terms and Conditions",
        "article_1": {
          "title": "ARTICLE 1: INTELLECTUAL PROPERTY AND BROADCAST LICENSE",
          "section_1_1": {
            "title": "1.1 Ownership Guarantee",
            "content": "By uploading audio and video content to the Platform, the User irrevocably certifies that they are the exclusive owner of all intellectual property rights (copyright, neighboring rights, image rights) or that they have the necessary permissions. The User guarantees SPLTCHR! against any claims or allegations from third parties."
          },
          "section_1_2": {
            "title": "1.2 Hosting and Operating License",
            "content": "The User grants the Platform the right to broadcast their content on the site www.spltchr.dev. To this end, they grant SPLTCHR! a non-exclusive, free license for:",
            "list": {
              "reproduction": "Reproduction: for storage, transcoding, and technical processing of streams.",
              "representation": "Representation: for public communication on all digital networks and devices.",
              "adaptation": "Technical adaptation: limited to the necessities of the 'multi-view' format and playback optimization (compression, formatting)."
            }
          }
        },
        "article_2": {
          "title": "ARTICLE 2: OBLIGATIONS OF THE UPLOADER AND PROHIBITED CONTENT",
          "content": "The User is solely responsible for the content they upload. They agree not to distribute content that is:",
          "list": {
            "pornographic": "Of a pornographic or child pornography nature.",
            "violence": "Exhibiting extreme violence (acts of torture, murder, barbarism).",
            "hateful": "Advocating terrorism or inciting hatred, violence, or discrimination.",
            "intellectual_property": "Infringing upon third-party intellectual property rights."
          }
        },
        "article_3": {
          "title": "ARTICLE 3: MINOR'S SAFETY AND ZERO TOLERANCE",
          "content": "The Platform is accessible to minors. SPLTCHR! enforces a zero-tolerance policy regarding endangering minors. Any illegal content targeting or depicting minors will result in the immediate termination of the account and reporting to the relevant authorities (Police/Gendarmerie, PHAROS platform)."
        },
        "article_4": {
          "title": "ARTICLE 4: MODERATION AND THE HOST'S RESPONSIBILITY",
          "section_4_1": {
            "title": "4.1 Legal Status",
            "content": "In accordance with article 6 of the LCEN, SPLTCHR! acts as a host. As such, the Platform has no general obligation to monitor content. Its responsibility can only be engaged if it fails to promptly remove manifestly illegal content after notification."
          },
          "section_4_2": {
            "title": "4.2 Reporting",
            "content": "Any user can report abusive content via the contact address or the dedicated reporting button."
          },
          "section_4_3": {
            "title": "4.3 Sanctions",
            "content": "SPLTCHR! reserves the right to remove any content or suspend any account that violates these terms and conditions, without notice or compensation."
          }
        },
        "article_5": {
          "title": "ARTICLE 5: DATA PROTECTION (GDPR)",
          "content": "The data collected during the upload and account creation is processed in accordance with our Privacy Policy. The User has the right to access, rectify, and delete their personal data, which they may exercise at any time."
        },
        "article_6": {
          "title": "ARTICLE 6: APPLICABLE LAW AND JURISDICTION",
          "content": "These terms and conditions are governed by French law. In the event of a dispute regarding the interpretation or execution of these terms, and failing an amicable agreement, the courts of the jurisdiction of the editor's registered office shall have exclusive jurisdiction."
        }
      }
    },
          "login": {
            "connexion":"Connexion",
            "mail":"Mail",
            "password":"Password"
          },
          "userCreator": {
            "connexion":"Connexion",
            "mail":"Mail",
            "password":"Password",
            "inscrire":"Register",
          },
          "header": {
            "connexion":"Connexion",
            "demo":"Démo",
            "register":"Register",
            "upload":"Upload"
          }
  }
},

      fr: {
        translation: {
          "welcome": "Bienvenue dans notre application",
          "upload": {
            "videosTitle": "Vidéos",
            "audioTitle": "Audio",
            "insertVideo": "Insérez votre vidéo",
            "insertAudio": "Insérez votre fichier audio",
            "uploadButton": "UPLOAD",
            "modalLabel": "Mon Popup",
            "termsTitle": "Conditions Générales d'Utilisation",
            "introductionText": "Le site www.spltchr.dev (ci-après la 'Plateforme')...",
            "accept": "Accepter",
            "decline": "Refuser",
            "iframe_usage": "L'iframe de votre vidéo multivue sera uniquement utilisable sur un site web marchant",
            "alert": {
              "video": "Veuillez déposer une vidéo.",
              "audio": "Veuillez déposer un fichier audio.",
              "videoSize": "La taille de la vidéo ne doit pas dépasser 70 Mo.",
              "audioSize": "La taille du fichier audio ne doit pas dépasser 20 Mo."
            },
            "articles": {
                "introduction": "Le site www.spltchr.dev (ci-après la Plateforme) est un service SaaS d’hébergement et de création vidéo en multivue exploité par la société Weaverize. Les présentes CGU ont pour objet de définir les modalités d'accès et d'utilisation des services.",
                "title":"Conditions Générales d'Utilisation",
                "article_1": {
                    "title": "ARTICLE 1 : PROPRIÉTÉ INTELLECTUELLE ET LICENCE DE DIFFUSION",
                    "section_1_1": {
                        "title": "1.1 Garantie de Propriété",
                        "content": "En déposant des contenus audio et vidéo sur la Plateforme, l’Utilisateur certifie de manière irrévocable qu'il est le propriétaire exclusif de l’intégralité des droits de propriété intellectuelle (droits d’auteur, droits voisins, droits à l’image) ou qu’il dispose des autorisations nécessaires. L'Utilisateur garantit SPLTCHR ! contre tout recours ou revendication de tiers."
                    },
                    "section_1_2": {
                        "title": "1.2 Licence d’Hébergement et d'Exploitation",
                        "content": "L'Utilisateur autorise la Plateforme à diffuser ses contenus sur le site www.spltchr.dev. À cette fin, il concède à SPLTCHR ! une licence non-exclusive et gratuite de :",
                        "list": {
                            "reproduction": "Reproduction : pour le stockage, le transcodage et le traitement technique des flux.",
                            "representation": "Représentation : pour la communication au public sur tous réseaux numériques et terminaux.",
                            "adaptation": "Adaptation technique : limitée aux nécessités du format \"multivue\" et de l'optimisation de lecture (compression, formatage)."
                        }
                    }
                },
                "article_2": {
                    "title": "ARTICLE 2 : OBLIGATIONS DE L'UPLOADER ET CONTENUS INTERDITS",
                    "content": "L'Utilisateur est seul responsable des contenus qu'il met en ligne. Il s'engage à ne pas diffuser de contenus :",
                    "list": {
                        "pornographic": "À caractère pornographique ou pédopornographique.",
                        "violence": "Présentant une violence extrême (actes de torture, meurtre, barbarie).",
                        "hateful": "Faisant l'apologie du terrorisme ou incitant à la haine, à la violence ou à la discrimination.",
                        "intellectual_property": "Portant atteinte aux droits de propriété intellectuelle de tiers."
                    }
                },
                "article_3": {
                    "title": "ARTICLE 3 : SÉCURITÉ DES MINEURS ET TOLÉRANCE ZÉRO",
                    "content": "La Plateforme est accessible aux mineurs. SPLTCHR ! applique une politique de tolérance zéro concernant la mise en danger des mineurs. Tout contenu illicite ciblant ou mettant en scène des mineurs entraînera la suppression immédiate du compte et un signalement aux autorités compétentes (Police/Gendarmerie, plateforme PHAROS)."
                },
                "article_4": {
                    "title": "ARTICLE 4 : MODÉRATION ET RESPONSABILITÉ DE L'HÉBERGEUR",
                    "section_4_1": {
                        "title": "4.1 Statut juridique",
                        "content": "Conformément à l'article 6 de la LCEN, SPLTCHR ! agit en qualité d'hébergeur. À ce titre, la Plateforme n'a pas d'obligation générale de surveillance des contenus. Sa responsabilité ne peut être engagée que si elle n'a pas retiré promptement un contenu manifestement illicite après notification."
                    },
                    "section_4_2": {
                        "title": "4.2 Signalement",
                        "content": "Tout utilisateur peut signaler un contenu abusif via l'adresse de contact ou le bouton de signalement dédié."
                    },
                    "section_4_3": {
                        "title": "4.3 Sanctions",
                        "content": "SPLTCHR ! se réserve le droit de supprimer tout contenu ou suspendre tout compte ne respectant pas les présentes CGU, sans préavis ni indemnité."
                    }
                },
                "article_5": {
                    "title": "ARTICLE 5 : PROTECTION DES DONNÉES (RGPD)",
                    "content": "Les données collectées lors de l'upload et de la création de compte sont traitées conformément à notre Politique de Confidentialité. L'Utilisateur dispose d'un droit d'accès, de rectification et de suppression de ses données personnelles qu'il peut exercer à tout moment."
                },
                "article_6": {
                    "title": "ARTICLE 6 : DROIT APPLICABLE ET JURIDICTION",
                    "content": "Les présentes CGU sont soumises au droit français. En cas de litige relatif à l'interprétation ou à l'exécution des présentes, et à défaut d'accord amiable, les tribunaux du ressort du siège social de l'éditeur seront seuls compétents."
                }
            }
          },
          "login": {
            "connexion":"Connexion",
            "mail":"Mail",
            "password":"Mot de passe"
          },
          "userCreator": {
            "connexion":"Connexion",
            "mail":"Mail",
            "password":"Mot de passe",
            "inscrire":"S'inscrire",

          },
          "header": {
            "connexion":"Connexion",
            "demo":"Démo",
            "register":"S'inscrire",
            "upload":"Téléverser"
          }
        }
      }
    },
    lng: "fr", 
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
