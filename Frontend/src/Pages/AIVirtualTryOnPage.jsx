import React, { useState, useRef } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { Camera, Upload, Sparkles, History, X, Download, Loader2, AlertCircle, CheckCircle, Zap } from 'lucide-react';
import axios from 'axios';

const AIVirtualTryOnPage = () => {
  const { getToken, userId } = useAuth(); // ✅ FIXED: Use useAuth instead of useUser
  const [personImage, setPersonImage] = useState(null);
  const [garmentImage, setGarmentImage] = useState(null);
  const [personPreview, setPersonPreview] = useState(null);
  const [garmentPreview, setGarmentPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const personInputRef = useRef(null);
  const garmentInputRef = useRef(null);

  const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';


  // Handle image selection
  const handleImageSelect = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('Image size must be less than 10MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      if (type === 'person') {
        setPersonImage(file);
        setPersonPreview(reader.result);
      } else {
        setGarmentImage(file);
        setGarmentPreview(reader.result);
      }
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  // Generate try-on
  const handleTryOn = async () => {
    if (!personImage || !garmentImage) {
      setError('Please upload both person and garment images');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('person', personImage);
      formData.append('garment', garmentImage);

      const token = await getToken(); // ✅ FIXED: Correct way to get token
      const response = await axios.post(
        `${API_BASE}/api/tryon/generate`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${token}`,
          },
          timeout: 60000,
        }
      );

      setResult(response.data.resultUrl);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Try-on error:', err);
      
      if (err.response?.status === 503) {
        setError('AI model is loading. Please wait 20-30 seconds and try again.');
      } else if (err.code === 'ECONNABORTED') {
        setError('Request timeout. Please try with smaller images.');
      } else {
        setError(err.response?.data?.message || 'Failed to generate try-on. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Fetch history
  const fetchHistory = async () => {
    setLoadingHistory(true);
    try {
      const token = await getToken(); // ✅ FIXED
      const response = await axios.get(
        `${API_BASE}/api/tryon/history`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setHistory(response.data.history);
      setShowHistory(true);
    } catch (err) {
      console.error('Failed to fetch history:', err);
      setError('Failed to load history');
    } finally {
      setLoadingHistory(false);
    }
  };

  // Download result
  const downloadResult = () => {
    if (!result) return;
    
    const link = document.createElement('a');
    link.href = result;
    link.download = `tryon-result-${Date.now()}.png`;
    link.click();
  };

  // Reset
  const handleReset = () => {
    setPersonImage(null);
    setGarmentImage(null);
    setPersonPreview(null);
    setGarmentPreview(null);
    setResult(null);
    setError(null);
    setSuccess(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 lg:mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 lg:w-12 lg:h-12 text-purple-400 animate-pulse" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              AI Virtual Try-On
            </h1>
          </div>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Upload your photo and a garment image to see how it looks on you instantly using AI magic! ✨
          </p>
          <button
            onClick={fetchHistory}
            disabled={loadingHistory}
            className="mt-4 inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gray-800 border-2 border-purple-500 rounded-full text-purple-400 font-semibold hover:bg-purple-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-purple-500/50 disabled:opacity-50"
          >
            {loadingHistory ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Loading...
              </>
            ) : (
              <>
                <History className="w-5 h-5" />
                View History
              </>
            )}
          </button>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-900/30 border-2 border-red-500 rounded-2xl flex items-start gap-3 backdrop-blur-sm">
            <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold text-red-300">Error</p>
              <p className="text-red-200 text-sm">{error}</p>
            </div>
            <button onClick={() => setError(null)} className="ml-auto">
              <X className="w-5 h-5 text-red-400 hover:text-red-300" />
            </button>
          </div>
        )}

        {success && (
          <div className="max-w-2xl mx-auto mb-6 p-4 bg-green-900/30 border-2 border-green-500 rounded-2xl flex items-center gap-3 backdrop-blur-sm animate-bounce-once">
            <CheckCircle className="w-6 h-6 text-green-400" />
            <p className="font-semibold text-green-300">Try-on generated successfully! 🎉</p>
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8 mb-8 lg:mb-12">
          {/* Person Image Upload */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 border-2 border-purple-500/30 hover:border-purple-500 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4 lg:mb-6">
              <Camera className="w-5 h-5 lg:w-6 lg:h-6 text-purple-400" />
              <h2 className="text-xl lg:text-2xl font-bold text-white">Your Photo</h2>
            </div>

            <div
              onClick={() => personInputRef.current?.click()}
              className={`relative aspect-[3/4] border-3 border-dashed rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden ${
                personPreview
                  ? 'border-purple-400 bg-purple-900/20'
                  : 'border-gray-600 bg-gray-900/50 hover:border-purple-400 hover:bg-purple-900/20'
              }`}
            >
              {personPreview ? (
                <>
                  <img
                    src={personPreview}
                    alt="Person"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setPersonImage(null);
                      setPersonPreview(null);
                    }}
                    className="absolute top-2 right-2 p-2 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <Upload className="w-12 h-12 lg:w-16 lg:h-16 mb-4" />
                  <p className="text-base lg:text-lg font-semibold">Upload Photo</p>
                  <p className="text-xs lg:text-sm">Click to browse</p>
                </div>
              )}
            </div>

            <input
              ref={personInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageSelect(e, 'person')}
              className="hidden"
            />

            <p className="mt-4 text-xs lg:text-sm text-gray-400 text-center">
              Best results with full-body photos, clear background
            </p>
          </div>

          {/* Garment Image Upload */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 border-2 border-pink-500/30 hover:border-pink-500 transition-all duration-300">
            <div className="flex items-center gap-3 mb-4 lg:mb-6">
              <Sparkles className="w-5 h-5 lg:w-6 lg:h-6 text-pink-400" />
              <h2 className="text-xl lg:text-2xl font-bold text-white">Garment</h2>
            </div>

            <div
              onClick={() => garmentInputRef.current?.click()}
              className={`relative aspect-[3/4] border-3 border-dashed rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden ${
                garmentPreview
                  ? 'border-pink-400 bg-pink-900/20'
                  : 'border-gray-600 bg-gray-900/50 hover:border-pink-400 hover:bg-pink-900/20'
              }`}
            >
              {garmentPreview ? (
                <>
                  <img
                    src={garmentPreview}
                    alt="Garment"
                    className="w-full h-full object-contain bg-gray-900"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setGarmentImage(null);
                      setGarmentPreview(null);
                    }}
                    className="absolute top-2 right-2 p-2 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <Upload className="w-12 h-12 lg:w-16 lg:h-16 mb-4" />
                  <p className="text-base lg:text-lg font-semibold">Upload Garment</p>
                  <p className="text-xs lg:text-sm">Click to browse</p>
                </div>
              )}
            </div>

            <input
              ref={garmentInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageSelect(e, 'garment')}
              className="hidden"
            />

            <p className="mt-4 text-xs lg:text-sm text-gray-400 text-center">
              Product photos, flat lays, or model shots work great
            </p>
          </div>

          {/* Result */}
          <div className="bg-gray-800/50 backdrop-blur-md rounded-3xl shadow-2xl p-4 sm:p-6 lg:p-8 border-2 border-blue-500/30">
            <div className="flex items-center gap-3 mb-4 lg:mb-6">
              <Zap className="w-5 h-5 lg:w-6 lg:h-6 text-blue-400" />
              <h2 className="text-xl lg:text-2xl font-bold text-white">Result</h2>
            </div>

            <div className="relative aspect-[3/4] border-3 border-dashed border-blue-500/50 rounded-2xl bg-gradient-to-br from-blue-900/20 to-purple-900/20 overflow-hidden">
              {loading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm">
                  <Loader2 className="w-12 h-12 lg:w-16 lg:h-16 text-blue-400 animate-spin mb-4" />
                  <p className="text-base lg:text-lg font-semibold text-white">Generating magic...</p>
                  <p className="text-xs lg:text-sm text-gray-400 mt-2">This may take 20-30 seconds</p>
                  <div className="mt-4 flex gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              ) : result ? (
                <>
                  <img
                    src={result}
                    alt="Try-on result"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={downloadResult}
                    className="absolute top-4 right-4 p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
                  >
                    <Download className="w-5 h-5 text-white" />
                  </button>
                </>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
                  <Sparkles className="w-12 h-12 lg:w-16 lg:h-16 mb-4 opacity-50" />
                  <p className="text-base lg:text-lg font-semibold">Your result will appear here</p>
                </div>
              )}
            </div>

            <p className="mt-4 text-xs lg:text-sm text-gray-400 text-center">
              High-quality AI-generated try-on preview
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 lg:mb-16">
          <button
            onClick={handleTryOn}
            disabled={!personImage || !garmentImage || loading}
            className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold text-base sm:text-lg rounded-full shadow-xl hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6" />
                Generate Try-On
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 bg-gray-800 border-2 border-gray-600 text-gray-300 font-bold text-base sm:text-lg rounded-full shadow-lg hover:shadow-xl hover:border-gray-500 hover:bg-gray-700 transition-all duration-300"
          >
            Reset
          </button>
        </div>

        {/* Tips Section */}
        <div className="bg-gray-800/50 backdrop-blur-md rounded-3xl shadow-2xl p-6 lg:p-8 border-2 border-purple-500/30">
          <h3 className="text-xl lg:text-2xl font-bold text-white mb-6 text-center">💡 Tips for Best Results</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-purple-500">
                <Camera className="w-6 h-6 lg:w-8 lg:h-8 text-purple-400" />
              </div>
              <h4 className="font-bold text-white mb-2">Clear Photo</h4>
              <p className="text-gray-400 text-sm">Use well-lit photos with simple backgrounds for best results</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-pink-900/50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-pink-500">
                <Sparkles className="w-6 h-6 lg:w-8 lg:h-8 text-pink-400" />
              </div>
              <h4 className="font-bold text-white mb-2">Product Images</h4>
              <p className="text-gray-400 text-sm">Clean product photos or flat lays work amazingly well</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 lg:w-16 lg:h-16 bg-blue-900/50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-blue-500">
                <Upload className="w-6 h-6 lg:w-8 lg:h-8 text-blue-400" />
              </div>
              <h4 className="font-bold text-white mb-2">Image Size</h4>
              <p className="text-gray-400 text-sm">Keep images under 10MB for faster processing</p>
            </div>
          </div>
        </div>

        {/* History Modal */}
        {showHistory && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border-2 border-purple-500 rounded-3xl max-w-6xl w-full max-h-[90vh] overflow-y-auto p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl lg:text-3xl font-bold text-white">Your Try-On History</h2>
                <button
                  onClick={() => setShowHistory(false)}
                  className="p-2 hover:bg-gray-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-400 hover:text-white" />
                </button>
              </div>

              {history.length === 0 ? (
                <div className="text-center py-12">
                  <Sparkles className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400 text-lg">No try-on history yet. Create your first one!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                  {history.map((item) => (
                    <div
                      key={item._id}
                      className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl overflow-hidden border-2 border-purple-500/30 hover:border-purple-500 transition-all duration-300 cursor-pointer hover:scale-105"
                      onClick={() => {
                        setResult(item.resultImageUrl);
                        setShowHistory(false);
                      }}
                    >
                      <img
                        src={item.resultImageUrl}
                        alt="Try-on result"
                        className="w-full aspect-[3/4] object-cover"
                      />
                      <div className="p-4 bg-gray-900/50">
                        <p className="text-sm text-gray-400">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIVirtualTryOnPage;
