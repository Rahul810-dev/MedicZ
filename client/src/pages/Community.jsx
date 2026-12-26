
import { useMemo, useState } from 'react'
import {
  Search,
  Heart,
  MessageCircle,
  Bookmark,
  Plus,
  TrendingUp,
  ShieldCheck,
  Clock,
  Send,
} from 'lucide-react'

const initialPosts = [
  {
    id: 1,
    author: 'Ananya Sharma',
    role: 'Community member',
    category: 'Nutrition',
    time: '2 hours ago',
    title: 'What are some healthy breakfast options for busy mornings?',
    content:
      'I am trying to improve my eating habits. Looking for simple breakfast ideas that are nutritious and easy to prepare.',
    likes: 42,
    answers: 12,
    verified: false,
    liked: false,
    saved: false,
  },
  {
    id: 2,
    author: 'MedicZ Health Editorial',
    role: 'Editorial information',
    category: 'Heart Health',
    time: '5 hours ago',
    title: 'Why is regular blood pressure monitoring important?',
    content:
      'Blood pressure monitoring can help identify changes that may otherwise go unnoticed. Regular checks and appropriate clinical follow-up can support cardiovascular health.',
    likes: 86,
    answers: 18,
    verified: true,
    liked: false,
    saved: false,
  },
  {
    id: 3,
    author: 'Rahul Menon',
    role: 'Community member',
    category: 'Fitness',
    time: 'Yesterday',
    title: 'How do you stay consistent with your workout routine?',
    content:
      'I keep starting and stopping my fitness routine. What practical habits help you maintain consistency?',
    likes: 31,
    answers: 9,
    verified: false,
    liked: false,
    saved: false,
  },
  {
    id: 4,
    author: 'MedicZ Health Editorial',
    role: 'Editorial information',
    category: 'Mental Wellness',
    time: 'Yesterday',
    title: 'Understanding the importance of quality sleep',
    content:
      'Healthy sleep habits include maintaining a consistent sleep schedule and creating a comfortable sleep environment. Persistent sleep difficulties deserve professional attention.',
    likes: 64,
    answers: 14,
    verified: true,
    liked: false,
    saved: false,
  },
]

const categories = [
  'All',
  'Nutrition',
  'Heart Health',
  'Fitness',
  'Mental Wellness',
  'General Health',
]

export default function Community() {
  const [posts, setPosts] = useState(initialPosts)
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [showComposer, setShowComposer] = useState(false)
  const [question, setQuestion] = useState('')
  const [details, setDetails] = useState('')
  const [category, setCategory] = useState('General Health')
  const [savedOnly, setSavedOnly] = useState(false)

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' ||
        post.category === activeCategory

      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.content.toLowerCase().includes(search.toLowerCase())

      const matchesSaved =
        !savedOnly || post.saved

      return matchesCategory && matchesSearch && matchesSaved
    })
  }, [posts, activeCategory, search, savedOnly])

  const toggleLike = (id) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.likes + (post.liked ? -1 : 1),
            }
          : post
      )
    )
  }

  const toggleSave = (id) => {
    setPosts((current) =>
      current.map((post) =>
        post.id === id
          ? { ...post, saved: !post.saved }
          : post
      )
    )
  }

  const publishQuestion = (e) => {
    e.preventDefault()

    if (!question.trim() || !details.trim()) return

    const newPost = {
      id: Date.now(),
      author: 'Sarah Williams',
      role: 'Community member',
      category,
      time: 'Just now',
      title: question.trim(),
      content: details.trim(),
      likes: 0,
      answers: 0,
      verified: false,
      liked: false,
      saved: false,
    }

    setPosts((current) => [newPost, ...current])
    setQuestion('')
    setDetails('')
    setShowComposer(false)
    setActiveCategory('All')
    setSearch('')
    setSavedOnly(false)
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-sky-600">
            MEDICZ COMMUNITY
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Your health community
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Learn, share and discover health knowledge together.
          </p>
        </div>

        <button
          onClick={() => setShowComposer(!showComposer)}
          className="flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white transition hover:bg-sky-700"
        >
          <Plus size={19} />
          Ask a question
        </button>
      </div>

      {/* Community notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-sky-100 bg-sky-50 p-4">
        <ShieldCheck className="mt-1 shrink-0 text-sky-700" size={22} />
        <div>
          <p className="font-semibold text-slate-800">
            A healthier space for knowledge sharing
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Community posts are not a substitute for medical advice.
            Consult a qualified healthcare professional for diagnosis
            and treatment.
          </p>
        </div>
      </div>

      {/* Question composer */}
      {showComposer && (
        <form
          onSubmit={publishQuestion}
          className="space-y-4 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-bold text-slate-900">
            Start a discussion
          </h2>

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="What would you like to ask?"
            maxLength={180}
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
          />

          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Add more context to your question..."
            rows={4}
            maxLength={1200}
            required
            className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-sky-500"
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none"
            >
              {categories.filter((item) => item !== 'All').map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
              >
                <Send size={16} />
                Publish question
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Search */}
      <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4">
        <Search size={20} className="text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search discussions, topics and questions..."
          className="w-full bg-transparent text-sm outline-none"
        />
      </div>

      {/* Trending */}
      <div className="rounded-2xl bg-gradient-to-r from-sky-700 to-blue-500 p-5 text-white">
        <div className="flex items-center gap-2">
          <TrendingUp size={20} />
          <span className="text-sm font-semibold">
            Trending in MedicZ
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {['Healthy eating', 'Sleep quality', 'Heart health', 'Daily fitness'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setSearch(item === 'Daily fitness' ? 'fitness' : item.split(' ')[0])
                setSavedOnly(false)
              }}
              className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-semibold hover:bg-white/25"
            >
              #{item.replaceAll(' ', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => {
              setActiveCategory(item)
              setSavedOnly(false)
            }}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              activeCategory === item && !savedOnly
                ? 'bg-sky-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-sky-400'
            }`}
          >
            {item}
          </button>
        ))}

        <button
          onClick={() => setSavedOnly(!savedOnly)}
          className={`rounded-full px-4 py-2.5 text-sm font-semibold ${
            savedOnly
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          <Bookmark size={14} className="mr-1 inline" />
          Saved
        </button>
      </div>

      {/* Feed */}
      <div className="space-y-4">

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {savedOnly ? 'Saved discussions' : 'Latest discussions'}
          </h2>

          <span className="text-sm text-slate-500">
            {filteredPosts.length} posts
          </span>
        </div>

        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6"
          >

            <div className="flex items-start justify-between gap-3">

              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky-100 font-bold text-sky-700">
                  {post.author.charAt(0)}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-sm font-bold text-slate-900">
                      {post.author}
                    </p>

                    {post.verified && (
                      <ShieldCheck
                        size={15}
                        className="text-sky-600"
                        title="MedicZ editorial account"
                      />
                    )}
                  </div>

                  <p className="text-xs text-slate-500">
                    {post.role} · {post.time}
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700">
                {post.category}
              </span>
            </div>

            <div className="mt-5">
              <h3 className="text-lg font-bold text-slate-900">
                {post.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {post.content}
              </p>
            </div>

            {post.verified && (
              <p className="mt-3 text-xs text-sky-700">
                Editorial information account. Individual posts should
                undergo medical review before receiving a verified
                clinical label.
              </p>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">

              <div className="flex items-center gap-5">

                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-2 text-sm ${
                    post.liked ? 'text-rose-600' : 'text-slate-500'
                  }`}
                >
                  <Heart
                    size={18}
                    fill={post.liked ? 'currentColor' : 'none'}
                  />
                  {post.likes}
                </button>

                <button
                  onClick={() => window.alert(
                    'Discussion replies will be implemented in the next community milestone.'
                  )}
                  className="flex items-center gap-2 text-sm text-slate-500"
                >
                  <MessageCircle size={18} />
                  {post.answers} answers
                </button>

              </div>

              <button
                onClick={() => toggleSave(post.id)}
                title="Save discussion"
                className={post.saved ? 'text-sky-600' : 'text-slate-400'}
              >
                <Bookmark
                  size={19}
                  fill={post.saved ? 'currentColor' : 'none'}
                />
              </button>

            </div>
          </article>
        ))}

        {filteredPosts.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center">
            <MessageCircle className="mx-auto text-slate-300" size={36} />
            <h3 className="mt-3 font-bold text-slate-800">
              No discussions found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try another search or create a new discussion.
            </p>
          </div>
        )}

      </div>

    </div>
  )
}
