import dynamic from "next/dynamic"

const SimpleMDE = dynamic(() => import("react-simplemde-editor"), {
    ssr: false
})

export default SimpleMDE