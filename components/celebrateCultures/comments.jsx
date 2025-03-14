import React, { useState, useEffect } from "react";
import avatar from '../../public/images/user-avatar.png';
import Image from "next/image";
import { postCommentRequest } from '@/actions/celebrateculture';
import { FiArrowRight } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import Input from '../reusable/AuthInput';
import TextArea from '../reusable/AuthTextArea';
import CheckBox from '../reusable/Checkbox';

const Comment = ({ comment, level = 0, handleReply }) => {
  return (
    <div className={`mt-6 ${level > 0 ? "pl-4" : ""}`}>
      <div className="flex items-start gap-4">
        {/* User Avatar */}
        <Image
          src={avatar}
          width={40}
          height={40}
          className="w-12 h-12 object-cover rounded-full"
          priority={true}
          alt="User Avatar"
        />

        <div className="flex-1">
          {/* Comment Author */}
          <h4 className="text-gray-800 font-semibold">{comment.cname}</h4>

          {/* Comment Text */}
          <p className="mt-2 text-gray-700">{comment.comment}</p>

          {/* Reply Button */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-500 text-sm">April 22, 2016 at 10:30 am</span>
            <button
              className="text-blue-600 text-sm font-medium mt-2 hover:underline"
              onClick={() => handleReply(comment)}
            >
              Reply
            </button>
          </div>

          {/* Render Nested Replies */}
          {comment.reply.length > 0 && (
            <div>
              {comment.reply.map((reply) => (
                <Comment key={reply.id} comment={reply} level={level + 1} handleReply={handleReply} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ✅ Function to count all comments (including replies)
const countTotalComments = (comments) => {
  return comments.reduce((count, comment) => {
    return count + 1 + countTotalComments(comment.reply);
  }, 0);
};

const CommentList = ({ comments, data }) => {
  const [comment, setComment] = useState({
    comment: "",
    cname: "",
    email: "",
    website: "",
    parent_id: "0",
  });
  const [replyingTo, setReplyingTo] = useState(null);
  const [saveInfo, setSaveInfo] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const savedName = localStorage.getItem("commenterName");
    const savedEmail = localStorage.getItem("commenterEmail");
    const savedWebsite = localStorage.getItem("commenterWebsite");
    const savedSaveInfo = localStorage.getItem("saveUserInfo") === "true";

    if (savedName || savedEmail || savedWebsite) {
      setComment({
        ...comment,
        cname: savedName || "",
        email: savedEmail || "",
        website: savedWebsite || "",
      });
      setSaveInfo(savedSaveInfo);
    }
  }, []);

  const totalComments = countTotalComments(comments);

  // ✅ Handle reply button click
  const handleReply = (replyToComment) => {
    setReplyingTo(replyToComment);
    setComment({ ...comment, parent_id: replyToComment.id });
  };

  // ✅ Handle cancel reply
  const cancelReply = () => {
    setReplyingTo(null);
    setComment({ ...comment, parent_id: "0" });
  };

  const submitComment = () => {
    if (saveInfo) {
      localStorage.setItem("commenterName", comment.cname);
      localStorage.setItem("commenterEmail", comment.email);
      localStorage.setItem("commenterWebsite", comment.website);
      localStorage.setItem("saveUserInfo", "true");
    } else {
      localStorage.removeItem("commenterName");
      localStorage.removeItem("commenterEmail");
      localStorage.removeItem("commenterWebsite");
      localStorage.removeItem("saveUserInfo");
    }

    // Dispatch Comment
    dispatch(postCommentRequest({ comment: comment, post_slug: data.slug }));

    // Reset after submitting
    setReplyingTo(null);
    setComment({
      comment: comment.comment,
      cname: comment.cname,
      email: comment.email,
      website: comment.website,
      parent_id: "0",
    });
  };

  const onChange = (value, key) => {
    setComment({ ...comment, [key]: value });
  };

  return (
    <div className="flex flex-col gap-8 mx-auto p-6 shadow-md rounded-lg">
      <div>
        <h3 className="text-xl font-semibold mb-4">{totalComments} Comments</h3>
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} handleReply={handleReply} />
        ))}
      </div>

      {/* Replying Context */}


      {/* Comment Form */}
      <div>
        <div className="font-bold text-xl mb-4">Leave a Comment</div>
        {replyingTo && (
          <div className="bg-gray-100 p-4 rounded-md bg-white mb-4">
            <p className="text-sm font-semibold text-gray-700">Replying to: {replyingTo.cname}</p>
            <p className="text-gray-600">{replyingTo.comment}</p>
            <button className="text-red-500 text-sm mt-2 hover:underline" onClick={cancelReply}>
              Cancel Reply
            </button>
          </div>
        )}
        <div className="flex flex-col gap-2 lg:w-3/4">

          <TextArea
            textColor="black"
            opacity={false}
            inputHeight={40}
            error={!comment.comment}
            onChange={(e) => onChange(e.target.value, "comment")}
            placeholder={"Write Your Comment Here..."}
          />
          <Input
            textColor="black"
            opacity={false}
            error={!comment.cname}
            onChange={(e) => onChange(e.target.value, "cname")}
            value={comment.cname || ""}
            placeholder={"Your Full Name"}
          />
          <Input
            textColor="black"
            opacity={false}
            error={!comment.email}
            onChange={(e) => onChange(e.target.value, "email")}
            value={comment.email || ""}
            placeholder={"E-mail Address"}
          />
          <Input
            textColor="black"
            opacity={false}
            onChange={(e) => onChange(e.target.value, "website")}
            value={comment.website || ""}
            placeholder={"Website"}
          />
          <CheckBox
            color="black"
            label="Save my name, email, and website in this browser for the next time I comment"
            checked={saveInfo}
            onChange={(e) => setSaveInfo(e.target.checked)}
          />
          <div
            className="bg-[#255B84] w-fit rounded-tr-2xl rounded-bl-2xl text-white px-5 py-3 cursor-pointer"
            onClick={submitComment}
          >
            <div className="flex items-center gap-2">
              <div className="font-bold text-lg">SUBMIT</div>
              <FiArrowRight color={"white"} size={20} className="cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentList;
