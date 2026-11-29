// LIENS DU SITE
//
// C'est le seul fichier à modifier pour ajouter, enlever ou changer un bouton.
// Une ligne = un bouton. Copie une ligne entière (avec la virgule à la fin)
// et change le texte, l'adresse et l'icône.
//
//   title : texte du bouton
//   hint  : petite ligne en dessous (tu peux l'enlever)
//   url   : adresse du lien
//   icon  : twitch, youtube, tiktok, x, bluesky, redbubble, amazon, matos
//
// La page d'accueil est en trois blocs : Vidéo, Réseaux, Boutique.
// La page Le matos est la liste MATOS, plus bas.
// Garde les guillemets et la virgule. Une virgule en trop en fin de liste
// ne casse rien.

const SITE_LINKS = {
  home: [
    {
      title: "Vidéo",
      links: [
      { title: "Mes lives", hint: "Twitch", url: "https://www.twitch.tv/alcabat", icon: "twitch" },
      { title: "Ma chaîne YouTube", url: "https://www.youtube.com/@alcabat", icon: "youtube" },
      { title: "Les rediffs", hint: "YouTube", url: "https://www.youtube.com/playlist?list=PLGketYttUxusXe8Hi3S1YSVTEwxpCHhIx", icon: "youtube" },
      { title: "Les extraits", hint: "TikTok", url: "https://www.tiktok.com/@alcabat", icon: "tiktok" },
      ],
    },
    {
      title: "Réseaux",
      links: [
      { title: "X", url: "https://x.com/AlcabatCC", icon: "x" },
      { title: "Bluesky", url: "https://bsky.app/profile/alcabat.bsky.social", icon: "bluesky" },
      ],
    },
    {
      title: "Boutique",
      links: [
      { title: "Ma boutique Redbubble", url: "https://www.redbubble.com/people/alcabat/shop", icon: "redbubble" },
      { title: "Le matos", url: "/matos/", icon: "matos" },
      ],
    },
  ],

  matos: [
      { title: "Ryzen 9 9950X", hint: "Processeur", url: "https://www.amazon.fr/AMD-RyzenTM-9950X-Processeur-Architecture/dp/B0D6NNRBGP?content-id=amzn1.sym.921c4632-ca90-449f-8b52-cdc6b4af4ccc:amzn1.sym.921c4632-ca90-449f-8b52-cdc6b4af4ccc&crid=109XAZE2ALT5H&cv_ct_cx=amd+9950x&keywords=amd+9950x&pd_rd_i=B0D6NNRBGP&pd_rd_r=ac0f780f-4648-449e-8024-ae4ed229daff&pd_rd_w=HOkp7&pd_rd_wg=d5K9k&pf_rd_p=921c4632-ca90-449f-8b52-cdc6b4af4ccc&pf_rd_r=4MKH5EJ1KK1PQGY103QF&qid=1757412933&sbo=RZvfv//HxDF%2BO5021pAnSA%3D%3D&sprefix=amd+9950x,aps,79&sr=1-1-f6a8e408-1525-4fff-bf34-90dfe9953f7b&linkCode=sl1&tag=alcabat-21&linkId=5d1834d9a9bb0c6e5f7bb26422d252e2&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "MSI MPG X870E Carbon", hint: "Carte mère", url: "https://www.amazon.fr/MSI-X870E-Carbon-WiFi-Carte/dp/B0DCZXJ32B?crid=1FKPOQW2O6S7W&dib=eyJ2IjoiMSJ9.c8Jx2UTGWDTrXjtqa5gqdZ5i--Of58M3OJm7XrJNRi8qxyk9LKLeCeyCdrjn0aGwiGi3Ykp_7nJmw1odcMeFakYEBJaNr1H7iS1ZV7qUjH44rhvWktC55-y_LHJhjdsHGRsTYQwlJ_hRiHULRkv3M8ihwO6rBmsjK2cqKoECCn20oQuRKYXhnA_OwEtjz8q1S3Uk0NU6r2vLkJA0MBKjL8iEGo7X5kSlKCKoLhSsClZ00OuzaJnZAokysOymrjo-hgVVOEaCPW6V9qFUWR5uyJBZ53dxbiJGaPlEkXkNkJk.SQ4mR6RgjWosn8XogSkbQvxdJ2gaKYuN2g6VD_42gMc&dib_tag=se&keywords=mpg%2Bx870e%2Bcarbon%2Bwifi&qid=1757413016&s=computers&sprefix=mpg%2Bx870e%2Bcarbon%2Bwifi,computers,71&sr=1-2&th=1&linkCode=sl1&tag=alcabat-21&linkId=40a041dc59601c23a7dd5f8dbd9968f9&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "Corsair Vengeance", hint: "64 Go DDR5", url: "https://www.amazon.fr/CORSAIR-Vengeance-6000MHz-Dordinateur-Compatible/dp/B0C5M7J967?crid=37P43SGUH95F9&dib=eyJ2IjoiMSJ9.9qPpkl8QYzoHQWKiNlksMpt1oRirqNEgjap_SA2klWw2CDCEuXNw9HaFQgHTa4VE2idZbJe5g4GyJMxJ28F5AQDHdTOR3U4876ztCEOM1-yCZ07YvXLnSUQO7Vf-rSqdc9O2pjqcb_38vfwdPfAJ-1RFg2sLkOnXWT_SW_c2fAQ5VXUEUyBwxF_3OoVfnj5brRdA9lqRFArJs471PaHxpdnFLC7RJ3aH64xEoWhArWvztU582Y5U2kYUvDdKKUzUspICsBWFKtYHF2oljJ5RESaxaBmrYB8LB-Rkk_IbLRU.y9lebqja9Bn8kZJhDfB68pbsvoSlt-up-K4L18-4tdM&dib_tag=se&keywords=ram%2Bcorsair%2Bddr5&qid=1757413067&s=computers&sprefix=ram%2Bcorsair%2Bddr5,computers,74&sr=1-17&th=1&linkCode=sl1&tag=alcabat-21&linkId=a055453b084c58858a9dde511a8c106c&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "Samsung 990 PRO 4 To", hint: "SSD", url: "https://www.amazon.fr/Samsung-Capacit%C3%A9-Intelligente-Rev%C3%AAtement-MZ-V9P4T0BW/dp/B0CBYZ6DD1?content-id=amzn1.sym.921c4632-ca90-449f-8b52-cdc6b4af4ccc:amzn1.sym.921c4632-ca90-449f-8b52-cdc6b4af4ccc&crid=25JM67X4716BR&cv_ct_cx=samsung%2B990%2Bpro&keywords=samsung%2B990%2Bpro&pd_rd_i=B0CBYZ6DD1&pd_rd_r=03616dc0-7b51-47ad-ae3a-8a89901d82bf&pd_rd_w=klHCJ&pd_rd_wg=eim5N&pf_rd_p=921c4632-ca90-449f-8b52-cdc6b4af4ccc&pf_rd_r=M6TZVMTK6ZRRP86ZYBYA&qid=1757491772&sbo=RZvfv//HxDF%2BO5021pAnSA%3D%3D&sprefix=samsung%2B990%2Bpro,aps,84&sr=1-1-f6a8e408-1525-4fff-bf34-90dfe9953f7b&th=1&linkCode=sl1&tag=alcabat-21&linkId=551fe996a3f146bd3783ee0ba5c93a67&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "Seasonic Prime TX-1300", hint: "Alimentation", url: "https://www.amazon.fr/Seasonic-Prime-TX-1300-1300W-ATX30-PRIME-TX-1300-ATX30/dp/B0C572JWW9?crid=82EYHC6Q4H98&dib=eyJ2IjoiMSJ9.8KAYyKuHGdi6xd07ALf8QSmGLh_jcr3FvecZGUqO2xofYhopZQIXxUy92b3eB6qWTSklUgMUiVPF88TCfw25tXs3vxZcmLXwW1a5VGgPOI2bMvfFYZpWUC32DmB0jjsECr9cx62y_FtqpjqMT81uoS77o0k0E0F7L7hDzkgzfjVfSclBsBPC4raSAWPMl_hNlhoKyhRAvFwuV_KU3p05a8d2uOQqW__Z_BhR5WPSei33wuM18bXIwVkjCFmfGV6gmvvNcPIaH0yLxfJKTDKkxLW-cdnJ8zKuY8IxRt6DJUA.yWNRzRSvEbztpXSrAGHA89yG6gcMq3DqLmXhvyqqDUc&dib_tag=se&keywords=seasonic+1300+prime&qid=1757413154&s=computers&sprefix=seasonic+1300+prime,computers,68&sr=1-1&linkCode=sl1&tag=alcabat-21&linkId=c4deaff42cbbd100e1cad1f50b363c34&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "Fractal Pop XL Air", hint: "Boîtier", url: "https://www.amazon.fr/Fractal-Design-Black-Clear-Tint/dp/B08T1VC921?crid=1Y2VICUG573F0&dib=eyJ2IjoiMSJ9.sg51KLTpSfQ37XQNFStglIFj250-cxDpqkPmzetywFnxfGDtATuhWErl17eSZt1nZFZHFy8hXyBcJBRQPu5496NFVl0r-J5DpCOnipPxwy8UOdZA0iY8mR1Dk6YBucBH7sFLzP5hqApPaYKk-_-539BoMI6uLxtJ2hoTEMpY4CKDxFs9gUelGfCuTnAASQYpOzyTcZmC4tCz76jKBh5NeerYpkvaes0dl7NpfDgkSpb_KSOaQLL4a6dwnQ2Myqrrv3Kc0pHdD_lgcxaUFYZsIttbL6fPsNVgLDG6bd63SGw.c6tNcq02Nz1qLXQnuiG7rYQ144UJWkVezr2RoOGPzUE&dib_tag=se&keywords=fractal%2Bpop%2Bair%2Bxl&qid=1757413225&sprefix=fractal%2Bpop%2Bair%2Bxl,aps,77&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1&linkCode=sl1&tag=alcabat-21&linkId=e2e351f468835c71d0eddbcdce30ba87&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "Sennheiser HD 660S2", hint: "Casque", url: "https://www.amazon.fr/Sennheiser-Audiophile-transducteur-Circulation-Acoustique/dp/B0BT7XXYTB?crid=1SU5Z0HGYED9H&dib=eyJ2IjoiMSJ9.cqkljTK4CT6Nn5FxIzC82U6vX2aVQl8RI_Grq0xUncpCiSzL-0f3kueBmHph49Hx-KRnZxtZDg1Yn-n-b6DqRvIPt5YJkvAgcOucvRxkcXM1R66dK8DL35mxxsG1K6MXE8ypju9-MRa8fAR0sz3Tv_gvW0TnSr8tek1pucoq3YEl9Bn1CNdJ-CFv3LByrU6wr6zzUuLvthXRDZdliUG3IUwZ_7cB3oMRaCCwjeEw7U21onIW-bQFTFO9kud-TcgQ1Vpiftm9h4WQyUKqpwfhoA4D4Dxj1abtrmHTDP2M-NofDcVRORp7HBSedQ-XC1nxt_9rcNxgLGPI3HGvexCJf5iJHD6-W7tkkncKKDFkYv8fNdHfvptxW7AHulkjc0rSvETnbb2r5DAap77ht9f_HzJWhBbVUpLs8MLxJXMh7K36D1TZzrkpZ7lgF2xxsoC_.FbVAjEFsYK3Yk-QOZnCOnmsEuCnJMqA7TXZx__igJXM&dib_tag=se&keywords=sennheiser+hd660s&nsdOptOutParam=true&qid=1735492723&sprefix=sennheiser+hd660,aps,85&sr=8-1&linkCode=sl1&tag=alcabat-21&linkId=da1fac99fd5fb787a008cd3278321b66&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
      { title: "Elgato Facecam Pro", hint: "Webcam", url: "https://www.amazon.fr/Corsair-20WAB9901-Elgato-FACECAM-Pro/dp/B0BJL7Q3SR?crid=YDC3ZW90OXK6&dib=eyJ2IjoiMSJ9.1VRZyJyjadGwSREkmxuBvwCqQUG4KfOJmUt1Z7_8fKYnlPJM3Ofsq1fe85g4t_TuT_2NTk-cSpATzRUhAFD8gF5PuagbBFJIUvSB_zeOX-wDz9mt8fIlkbAl78_tvABiGzQVwqs78srYzI4ELSWQb37hnwZ26UkkYT2Rgr_KDTNn09VUn-dRXzaxUE8Rp-4DHkWLkXJpxN79_vjFzWLdjqKZ0-zq8khAU1JxoU--OVzueACYfBM3g2iPS1D6yZGL0pn4czCqh-3U6fqX-aGd8XXoGJBm2sDoiRRogSnr3T9Oof7CK0itZb1xECmm0W-LgwCJR-JBOkfxrNAZWWnSKwIAsdqm7jFMpapyTg7ykHgZoDjTQh32QmpUNdLB9fcx3-U2yXtBwl_ZXUi9NeWImIMd9Q4I4WawBF4J0ClZMCSEjAoV-UsGYcC8RhELbJAy.48GzA1UD2Bxu9YPwmDdt-3zoyNvoSbmwsfvHI-Lzh5U&dib_tag=se&keywords=elgato%2Bcam%2Bpro&nsdOptOutParam=true&qid=1735474654&sprefix=elgato%2Bcam%2Bpro,aps,93&sr=8-5&th=1&linkCode=sl1&tag=alcabat-21&linkId=4344c9497bd5535316d93bec954f0fc6&language=fr_FR&ref_=as_li_ss_tl", icon: "amazon" },
  ],
};
