import React, { useState, useEffect, useRef, useContext } from "react";
import { Card, CardHeader, CardBody, CardFooter, Avatar, Button, Image, Input } from "@heroui/react";
import { Heart, MessageSquare as Chat, Share2 as Share, Send, Edit2, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";
import Lottie from "lottie-react";
import loadingAnimation from "../../../assets/loading.json";
import { AuthContext } from "../../../context/AuthContextProvider";

export default function PostCard({ posts }) {
  const { token, userId } = useContext(AuthContext);
  const commentInput = useRef(null);

  const [comments, setComments] = useState([]);
  const [loadingComments, setLoadingComments] = useState(true);
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState("");
  const [sending, setSending] = useState(false);
  // جلب كل الكومنتات
  async function fetchComments() {
    try {
      setLoadingComments(true);
      const { data } = await axios.get(
        `https://route-posts.routemisr.com/posts/${posts._id}/comments?page=1&limit=50`,
        { headers: { token } }
      );
      setComments(data.data.comments || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoadingComments(false);
    }
  }

  useEffect(() => {
    if (token) fetchComments();
  }, [token]);

  // إضافة كومنت جديد (عرض مؤقت "pending" أثناء الإرسال)
  async function createComment() {
    const content = commentInput.current?.value;
    if (!content) return;
    const pendingId = `pending-${Date.now()}`;
    const pendingComment = {
      _id: pendingId,
      content,
      commentCreator: { name: "You" },
      createdAt: new Date().toISOString(),
      pending: true,
    };
    // show pending comment immediately and clear input
    setComments((prev) => [pendingComment, ...prev]);
    if (commentInput.current) commentInput.current.value = "";
    try {
      setSending(true);
      const { data } = await axios.post(
        `https://route-posts.routemisr.com/posts/${posts._id}/comments`,
        { content },
        { headers: { token } }
      );
      const created = data?.data?.comment ?? data?.data;
      // replace pending with actual comment
      setComments((prev) => prev.map((c) => (c._id === pendingId ? created : c)));
    } catch (err) {
      console.log(err);
      // keep the comment visible but mark as failed so user can retry
      setComments((prev) => prev.map((c) => (c._id === pendingId ? { ...c, pending: false, failed: true } : c)));
    } finally {
      setSending(false);
    }
  }

  // حذف كومنت
  async function deleteComment(commentId) {
    try {
      await axios.delete(
        `https://route-posts.routemisr.com/posts/${posts._id}/comments/${commentId}`,
        { headers: { token } }
      );
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } catch (err) {
      console.log(err);
    }
  }

  // إعادة محاولة إرسال كومنت فشل إرساله
  async function retryComment(pendingId) {
    const target = comments.find((c) => c._id === pendingId);
    if (!target) return;
    const content = target.content;
    try {
      setSending(true);
      // mark as sending again
      setComments((prev) => prev.map((c) => (c._id === pendingId ? { ...c, pending: true, failed: false } : c)));
      const { data } = await axios.post(
        `https://route-posts.routemisr.com/posts/${posts._id}/comments`,
        { content },
        { headers: { token } }
      );
      const created = data?.data?.comment ?? data?.data;
      setComments((prev) => prev.map((c) => (c._id === pendingId ? created : c)));
    } catch (err) {
      console.log(err);
      setComments((prev) => prev.map((c) => (c._id === pendingId ? { ...c, pending: false, failed: true } : c)));
    } finally {
      setSending(false);
    }
  }

  // تعديل كومنت
  async function updateComment(commentId) {
    if (!editingContent) return;
    try {
      const { data } = await axios.put(
        `https://route-posts.routemisr.com/posts/${posts._id}/comments/${commentId}`,
        { content: editingContent },
        { headers: { token } }
      );
      setComments((prev) =>
        prev.map((c) => (c._id === commentId ? data.data.comment : c))
      );
      setEditingCommentId(null);
      setEditingContent("");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <Card className="max-w-3xl mx-auto my-6 shadow-lg rounded-2xl overflow-hidden border border-default-200">
      {/* Header */}
      <CardHeader className="justify-between px-5 py-3 bg-gray-50">
        <div className="flex gap-4 items-center">
          <Avatar isBordered radius="full" size="md" src={posts.user?.photo} />
          <div className="flex flex-col gap-0.5">
            <h4 className="text-sm font-semibold text-default-600">{posts.user?.name}</h4>
            <Link to={`/postdetails/${posts._id}`}>
              <h5 className="text-xs tracking-tight text-default-400">
                {posts.createdAt && new Date(posts.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </h5>
            </Link>
          </div>
        </div>
        <Button className="bg-transparent text-foreground border-default-200 hover:bg-gray-100 transition-all" color="primary" radius="full" size="sm">
          Actions
        </Button>
      </CardHeader>

      {/* Body */}
      <CardBody className="px-5 py-4 text-small text-default-400 space-y-4">
        <p className="leading-relaxed">{posts.body}</p>
        {posts.image && (
          <div className="flex justify-center">
            <Image isZoomed alt={posts.body} src={posts.image} className="rounded-xl object-cover w-full max-w-3xl shadow-md" />
          </div>
        )}
      </CardBody>

      {/* Footer */}
      <CardFooter className="flex flex-col gap-4 px-5 py-3 bg-gray-50 border-t border-default-200">
        <div className="flex justify-between md:justify-center gap-3">
          <Button variant="flat" color="danger" className="flex items-center gap-1 hover:bg-red-50 transition">
            <Heart size={18} /> Like ({posts.likesCount})
          </Button>
          <Button variant="flat" color="secondary" className="flex items-center gap-1 hover:bg-gray-100 transition">
            <Chat size={18} /> Comment ({posts.commentsCount})
          </Button>
          <Button variant="flat" color="primary" className="flex items-center gap-1 hover:bg-blue-50 transition">
            <Share size={18} /> Share ({posts.sharesCount})
          </Button>
        </div>

        {/* Add Comment */}
        <div className="flex items-center gap-3 mt-3">
          <Avatar size="sm" radius="full" src={posts.user?.photo} />
          <Input placeholder="Write a comment..." className="flex-1" ref={commentInput} />
          <Button
            onClick={createComment}
            disabled={sending}
            variant="flat"
            color="primary"
            className={`flex items-center gap-2 transition ${sending ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-50"}`}>
            {sending ? (
              <span className="text-sm italic">Sending...</span>
            ) : (
              <Send size={18} />
            )}
          </Button>
        </div>

        {/* All Comments */}
        {loadingComments ? (
          <div className="flex justify-center items-center mt-4">
            <Lottie animationData={loadingAnimation} loop={true} style={{ width: 100 }} />
          </div>
        ) : comments.length > 0 ? (
          <div className="mt-4 flex flex-col gap-3">
            {comments.map((comment) => (
              <div key={comment._id} className="flex flex-col bg-gray-50 p-3 rounded-lg shadow-sm">
                <div className="flex gap-3 items-start">
                  <Avatar size="sm" radius="full" src={comment.commentCreator?.photo} />
                  <div className="flex flex-col gap-1 flex-1">
                    <h6 className="text-sm font-semibold text-default-600">{comment.commentCreator?.name}</h6>

                    {editingCommentId === comment._id ? (
                      <div className="flex gap-2">
                        <Input
                          value={editingContent}
                          onChange={(e) => setEditingContent(e.target.value)}
                          className="flex-1"
                        />
                        <Button onClick={() => updateComment(comment._id)} variant="flat" color="primary">
                          Update
                        </Button>
                        <Button onClick={() => setEditingCommentId(null)} variant="flat" color="secondary">
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <p className="text-xs text-default-400">
                        {comment.content}
                        {comment.pending && <span className="ml-2 text-xs text-gray-500 italic">Sending...</span>}
                      </p>
                    )}
                  </div>

                  {comment.commentCreator?._id === userId && editingCommentId !== comment._id && (
                    <div className="flex gap-2">
                      <Button onClick={() => { setEditingCommentId(comment._id); setEditingContent(comment.content); }} variant="flat" color="secondary">
                        <Edit2 size={16} />
                      </Button>
                      <Button onClick={() => deleteComment(comment._id)} variant="flat" color="danger">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  )}
                </div>

                <span className="text-xs text-gray-400">{new Date(comment.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-gray-400">No comments yet.</p>
        )}
      </CardFooter>
    </Card>
  );
}