export interface DownloadItem {
  id: string;
  title: string;
  image: string;
  powerBiUrl: string;
  downloadUrl: string;
  buttonImage: string;
  authorName?: string;
  authorUrl?: string;
}

export const downloadIconUrl =
  "https://powerbi.pk/wp-content/uploads/2023/03/Download-Icon.png";

export const downloadItems: DownloadItem[] = [
  {
    id: "visual-health-management",
    title: "Visual Health Management Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/03/Visual-Health-Management-Dashboard.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiM2E0OWNiYTEtMmU5NS00YjkxLTkxZGEtZGU3MmQ5ZDgxZWFhIiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1sE4fE1VjtPm4IoLdUkfTXay4vd1T5qbL",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/03/button-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "food-delivery-dashboard",
    title: "Food Delivery Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/03/Food-Delivery-Dashboard.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiZjZkZWI1YjItZDg4YS00MWM0LWI5ZWEtOGI5YzBmNmZjMmM0IiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1lp14sBK3hYhoHLztrgnKwCpAN3mSZZ6R",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/03/Button-1-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "vaccination-centre",
    title: "Vaccination Centre",
    image: "https://powerbi.pk/wp-content/uploads/2023/03/Vaccination-Centre.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiMGU0NWRiZGQtYjdkNi00ZDE5LTgyMTItYmI4YzQzYWZhMzAxIiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1uwj9fJXV11PTHZ2LXV-8_2D7E7G0yLYp",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/03/Button-2-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "employee-of-the-month",
    title: "Employee of the Month",
    image: "https://powerbi.pk/wp-content/uploads/2023/03/Employee-of-themonth.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiMzhlYTNlNTEtMWZjNi00MDg3LWI3NjAtYmJiMWU2M2ExYWRhIiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1jjwRSyWQGh6Kd_exH6DRJNHIqkLnc_U3",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/03/Button-3-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "sales-dashboard",
    title: "Sales Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/03/Sales-Dashboard-laptop.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiMzQ4YTc3NzYtZDhhNC00ZDA4LTkxMDctZjFjNWU4MzNmOTY3IiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1pzDMrjvqPNzAtXcDlim8uhc3dEWsSBfV",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/03/Button-4-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "financial-dashboard",
    title: "Financial Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/03/Financial-Dashboard-laptop.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiNGI2OGFkYjgtOTQ3Ny00ZmUyLWIxZDUtYmQ0NmY0MjUyODVkIiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1q6zZDRx6QYk2jahllkH1GXvD7ts_cNR1",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/03/Button-5-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "goods-transport",
    title: "Goods Transport Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/04/Goods-Transport-laptop.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiOGVkMDVkZjMtYzUxMC00M2E5LTkwODMtM2QzYmZiOTRlODMzIiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/file/d/1-I8yQjHcnDs99HXPMEDGHVCzKveaIqSm/view?usp=share_link",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/04/button-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "heart-checkup",
    title: "Heart Checkup Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/04/Heart-Checkup-laptop.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiMWJmOTAwMWMtYjA3ZC00NTdkLTkzNmQtYTE1ZDhlNDI5YjU1IiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/file/d/1FD57SoALHziXk6eucgQSDFsUPzYtNmyj/view?usp=share_link",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/04/button-1-1024x235.png",
    authorName: "Mr. Ali Shamshir Irfan",
    authorUrl: "https://www.linkedin.com/in/ali-s-102325158/",
  },
  {
    id: "sales-vs-currency",
    title: "Sales vs Currency Dashboard",
    image: "https://powerbi.pk/wp-content/uploads/2023/04/Sales-vs-Currency.png",
    powerBiUrl: "https://app.powerbi.com/view?r=eyJrIjoiM2I4MGJkMGEtNjE4OC00ZTJkLTgxY2EtZGNhOTRmNTNhN2RlIiwidCI6IjY3ZDJkYjA2LTQ0YmQtNGMzMi1iN2Q5LTFhMjAyZjk4ZmM1YyIsImMiOjl9",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1vO54CiGv7HULr1qMM7yNrmYRom7cmnyb",
    buttonImage: "https://powerbi.pk/wp-content/uploads/2023/04/Currency-Dashboard-1024x235.png",
  },
];
