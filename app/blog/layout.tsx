import './blog.css';

/**
 * Wraps every /blog route. It only loads the blog stylesheet; the page chrome
 * (navigation, footer, theme) comes from the root layout.
 */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return children;
}
