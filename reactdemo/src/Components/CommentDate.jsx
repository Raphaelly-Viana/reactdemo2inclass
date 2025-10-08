export default function CommentDate({ date }) {
    console.log(date.toLocaleString())
    return (
        <div>
            {" "}
            {/* the comment date is another aspect */}
            {date.toLocaleString()}
        </div>
    );
}