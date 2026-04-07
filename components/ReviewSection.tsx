
import React, { useState, useEffect } from 'react';
import { db, collection, query, orderBy, onSnapshot, serverTimestamp, setDoc, doc, auth, signInAnonymously, onAuthStateChanged } from '../firebase';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, User, Clock, CheckCircle } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  comment: string;
  userId: string;
  deviceId: string;
  createdAt: any;
}

const ReviewSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [deviceId, setDeviceId] = useState<string | null>(null);

  // Initialize Auth and Device ID
  useEffect(() => {
    // 1. Get or create a persistent device ID
    let storedDeviceId = localStorage.getItem('abed_portfolio_device_id');
    if (!storedDeviceId) {
      storedDeviceId = 'dev_' + Math.random().toString(36).substr(2, 9) + Date.now();
      localStorage.setItem('abed_portfolio_device_id', storedDeviceId);
    }
    setDeviceId(storedDeviceId);

    // 2. Listen for auth state changes (Firebase persists the user locally)
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUserId(user.uid);
        setIsAuthLoading(false);
        setAuthError(null);
      } else {
        // If no user, sign in anonymously
        try {
          const userCredential = await signInAnonymously(auth);
          setUserId(userCredential.user.uid);
          setAuthError(null);
        } catch (error: any) {
          console.error("Auth error:", error);
          setAuthError(error.message || "Failed to authenticate with the server.");
          // Fallback to device ID if auth fails
          setUserId(storedDeviceId);
        } finally {
          setIsAuthLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Fetch Reviews
  useEffect(() => {
    const q = query(collection(db, 'reviews'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedReviews = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Review[];
      setReviews(fetchedReviews);
      
      // Check if current user has already submitted
      if (deviceId) {
        const userReview = fetchedReviews.find(r => r.deviceId === deviceId);
        if (userReview) setHasSubmitted(true);
      }
    }, (error) => {
      console.error("Snapshot error:", error);
      // Don't throw here to avoid crashing the component, but log it
    });
    return () => unsubscribe();
  }, [deviceId]);

  const handleFirestoreError = (error: unknown, operationType: string, path: string | null) => {
    const errInfo = {
      error: error instanceof Error ? error.message : String(error),
      authInfo: {
        userId: auth.currentUser?.uid,
        email: auth.currentUser?.email,
        emailVerified: auth.currentUser?.emailVerified,
        isAnonymous: auth.currentUser?.isAnonymous,
        tenantId: auth.currentUser?.tenantId,
        providerInfo: auth.currentUser?.providerData.map(provider => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL
        })) || []
      },
      operationType,
      path
    };
    console.error('Firestore Error: ', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment || !userId || !deviceId || hasSubmitted) return;

    setIsSubmitting(true);
    const path = `reviews/${deviceId}`;
    try {
      // Use deviceId as document ID to enforce one review per device
      await setDoc(doc(db, 'reviews', deviceId), {
        name,
        comment,
        userId,
        deviceId,
        createdAt: serverTimestamp()
      });
      setName('');
      setComment('');
      setHasSubmitted(true);
    } catch (error) {
      handleFirestoreError(error, 'WRITE', path);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" className="py-20 px-6 bg-black/20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
            <MessageSquare size={24} />
          </div>
          <div>
            <h2 className="text-3xl font-display font-bold text-white tracking-tight">User Reviews</h2>
            <p className="text-gray-400 text-sm">Share your thoughts on the portfolio.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-[1fr_1.5fr] gap-12">
          {/* Review Form */}
          <div className="space-y-6">
            {isAuthLoading ? (
              <div className="bg-card/40 backdrop-blur-md border border-white/5 p-12 rounded-2xl text-center">
                <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-400 font-mono text-xs">Connecting to server...</p>
              </div>
            ) : authError ? (
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center">
                <p className="text-red-400 text-sm mb-4">Authentication Error: {authError}</p>
                <p className="text-gray-500 text-xs">Please ensure your domain is authorized in Firebase Console and you have a stable internet connection.</p>
              </div>
            ) : hasSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-accent/5 border border-accent/20 rounded-2xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center text-accent mx-auto mb-4">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Review Submitted!</h3>
                <p className="text-gray-400 text-sm">Thank you for your feedback. You can only submit one review per session.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 bg-card/40 backdrop-blur-md border border-white/5 p-6 rounded-2xl">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Your Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                    <input 
                      type="text" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      required
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:border-accent outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Comment</label>
                  <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="I like this website, but I want to improve..."
                    required
                    rows={4}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 px-4 text-white focus:border-accent outline-none transition-all resize-none"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-accent text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : (
                    <>
                      <Send size={18} />
                      <span>Post Review</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Reviews List */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-accent/20">
            <AnimatePresence initial={false}>
              {reviews.length === 0 ? (
                <div className="text-center py-12 text-gray-500 font-mono text-sm italic">
                  No reviews yet. Be the first to share your thoughts!
                </div>
              ) : (
                reviews.map((review) => (
                  <motion.div 
                    key={review.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold">
                          {review.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-white">{review.name}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-mono text-gray-500">
                        <Clock size={10} />
                        <span>{review.createdAt && typeof review.createdAt.toDate === 'function' ? review.createdAt.toDate().toLocaleDateString() : 'Just now'}</span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed italic">
                      "{review.comment}"
                    </p>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
