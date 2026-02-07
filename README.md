# Subham A.'s Professional Portfolio

## Project Overview

This repository hosts the source code for Subham A.'s personal portfolio website. Developed as a modern, responsive single-page application, it serves as a digital showcase of professional experience, technical proficiencies, creative projects, and certifications. The site aims to provide a comprehensive overview of Subham's capabilities as a Fullstack Developer, offering an engaging user experience across various devices.

## Key Features

*   **Responsive Design:** Optimized for seamless viewing and interaction across desktops, tablets, and mobile devices, including a responsive navigation menu.
*   **Dynamic Content:** Content for experiences, proficiencies, certifications, and creative projects is managed centrally via `app/constants.ts` for easy updates.
*   **Resume Download:** A floating button provides quick access to download the professional CV.
*   **Contact Form:** A functional contact form for direct communication, utilizing Resend API (configured securely via environment variables).
*   **Professional & Engaging UI:** Built with modern web technologies to ensure a clean, intuitive, and visually appealing user interface.
*   **Detailed Proficiencies:** Showcases a wide array of technical skills with interactive logos and hover effects.
*   **Certifications Section:** Presents professional certifications in a clear, card-based layout, with links for verification where available.
*   **Creative Projects:** A dedicated section for creative works from Behance, highlighting a well-rounded skillset.

## Technologies Used

*   **Framework:** [Next.js](https://nextjs.org/) (React Framework)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Icons:** [React Icons](https://react-icons.github.io/react-icons/)
*   **Email Service:** [Resend](https://resend.com/) (for contact form submissions)
*   **Deployment:** [Vercel](https://vercel.com/) (recommended for Next.js applications)

## Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

*   Node.js (LTS version recommended)
*   npm or Yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git # Replace with actual repo URL
    cd porfolio # Navigate to the project directory if cloning the parent
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Environment Variables

Create a `.env.local` file in the root of the project and add the following environment variables:

```
EMAIL_API_KEY=your_resend_api_key_here
RESEND_FROM_EMAIL=your_verified_resend_from_email@example.com
RESEND_TO_EMAIL=your_personal_email_to_receive_messages@example.com
```

**Note:** Ensure `.env.local` is listed in your `.gitignore` to prevent sensitive information from being committed.

### Running the Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. Changes you make will automatically reload the page.

## Deployment

This application is optimized for deployment on [Vercel](https://vercel.com/).

1.  **Connect your GitHub repository** to Vercel.
2.  Vercel will automatically detect the Next.js project and configure the build settings.
3.  **Add Environment Variables** in your Vercel project settings for Production and Preview environments. You will need to add:
    *   `EMAIL_API_KEY`
    *   `RESEND_FROM_EMAIL`
    *   `RESEND_TO_EMAIL`

For more details on Next.js deployment, refer to the [Next.js deployment documentation](https://nextjs.org/docs/deployment).

## Contact

Feel free to reach out via the [contact form on the website](/contact) or connect through the social links provided.
