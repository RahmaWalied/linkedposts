import React, { useContext, useEffect, useState } from "react";
import { Card, CardHeader, CardBody, CardFooter, Avatar, Button, Image } from "@heroui/react";
import { Heart, MessageSquare as Chat, Share2 as Share } from "lucide-react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../../../context/AuthContextProvider";
import Lottie from "lottie-react";
import loadingAnimation from "../../../assets/loading.json";

export default function PostDetails() {
  const { postId } = useParams();
  const { token } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  async function getPostDetails() {
    try {
      setLoading(true);

      // جلب بيانات البوست
      const { data: postData } = await axios.get(
        `https://route-posts.routemisr.com/posts/${postId}`,
        { headers: { token } }
      );
      setPost(postData.data.post);

      const { data: commentsData } = await axios.get(
        `https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
        { headers: { token } }
      );
      setComments(commentsData.data.comments);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) getPostDetails();
  }, [token]);

  
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Lottie animationData={loadingAnimation} loop={true} style={{ width: 300 }} />
      </div>
    );

  if (!post)
    return (
      <div className="flex justify-center items-center h-screen text-xl font-bold text-red-600">
        Post not found
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto mt-10 px-4 md:px-0">
      <Card className="shadow-xl rounded-3xl overflow-hidden border border-gray-200">
        {/* Header */}
        <CardHeader className="flex justify-between items-center px-5 py-3 bg-gray-50">
          <div className="flex items-start sm:items-center gap-3 w-full">
            <Avatar isBordered radius="full" className="w-10 h-10 sm:w-12 sm:h-12" src={post.user?.photo} />
            <div className="flex flex-col gap-0.5">
              <h4 className="text-sm font-semibold text-default-600">{post.user?.name}</h4>
              <p className="text-xs tracking-tight text-default-400">
                {new Date(post.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </CardHeader>

        {/* Body */}
        <CardBody className="px-5 py-4 text-default-400 space-y-4">
          <p className="leading-relaxed text-lg">{post.body}</p>
          {post.image && (
            <div className="flex justify-center">
              <Image
                isZoomed
                alt={post.body}
                src={post.image}
                className="rounded-xl object-cover w-full shadow-md max-w-full sm:max-w-3xl"
              />
            </div>
          )}
        </CardBody>

        {/* Footer */}
        <CardFooter className="flex flex-col gap-4 px-5 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row justify-between sm:justify-center gap-3">
            <Button
              variant="flat"
              color="danger"
              className="flex items-center gap-1 hover:bg-red-50 transition w-full sm:w-auto justify-center"
            >
              <Heart size={18} /> <span className="ml-1">Like ({post.likesCount})</span>
            </Button>
            <Button
              variant="flat"
              color="secondary"
              className="flex items-center gap-1 hover:bg-gray-100 transition w-full sm:w-auto justify-center"
            >
              <Chat size={18} /> <span className="ml-1">Comment ({post.commentsCount})</span>
            </Button>
            <Button
              variant="flat"
              color="primary"
              className="flex items-center gap-1 hover:bg-blue-50 transition w-full sm:w-auto justify-center"
            >
              <Share size={18} /> <span className="ml-1">Share ({post.sharesCount})</span>
            </Button>
          </div>

          {/* All Comments */}
          {comments.length > 0 && (
            <div className="mt-4 flex flex-col gap-3">
              <h4 className="text-lg font-semibold mb-2">Comments</h4>
              {comments.map((comment) => (
                <div key={comment._id} className="flex flex-col bg-gray-50 p-3 rounded-lg shadow-sm">
                  <div className="flex gap-3 items-start">
                    <Avatar size="sm" radius="full" src={comment.commentCreator?.photo} />
                    <div className="flex flex-col gap-1">
                      <h6 className="text-sm font-semibold text-default-600">
                        {comment.commentCreator?.name}
                      </h6>
                      <p className="text-xs text-default-400">{comment.content}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {new Date(comment.createdAt).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}