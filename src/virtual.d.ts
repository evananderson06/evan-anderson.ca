declare module "virtual:photos/*" {
    const photos: {
        src: string;
        large: string;
        width: number;
        height: number;
        caption: string;
    }[];
    export default photos;
}

declare module "virtual:posts" {
    const posts: {
        title: string;
        subtitle: string;
        href: string;
        date: string;
        image: string | null;
    }[];
    export default posts;
}
