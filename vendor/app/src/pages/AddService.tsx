import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Upload,
  X,
  Check,
  Image as ImageIcon,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { categories } from '@/data/services';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { ToastContainer, type ToastType } from '@/components/ui-custom/Toast';

export function AddService() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: string; type: ToastType; title: string; message?: string }>>([]);
  const [images, setImages] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    price: '',
    location: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addToast = (type: ToastType, title: string, message?: string) => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, title, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (images.length + files.length > 5) {
      addToast('error', 'Maximum 5 images allowed');
      return;
    }

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages(prev => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (images.length === 0) newErrors.images = 'At least one image is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      addToast('error', 'Please fix the errors in the form');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    addToast('success', 'Service created successfully!', 'Your new service is now live.');
    
    setTimeout(() => {
      navigate('/services');
    }, 2000);
  };

  const inputClassName = (field: string) => cn(
    "rounded-xl border-[#E7E7EF] focus:border-[#6E56F8] focus:ring-[#6E56F8]/20 transition-all duration-200",
    errors[field] && "border-red-300 focus:border-red-500 focus:ring-red-500/20"
  );

  return (
    <div className="max-w-4xl mx-auto">
      <ToastContainer toasts={toasts} onClose={removeToast} />
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-6"
      >
        <Link to="/services">
          <Button variant="outline" size="icon" className="rounded-xl">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-[#1B1B2F]">Add New Service</h1>
          <p className="text-[#6B6B82]">Add it once. Book it forever.</p>
        </div>
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        onSubmit={handleSubmit}
        className="bg-white rounded-[28px] p-8 shadow-[0_18px_40px_rgba(27,27,47,0.10)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Title */}
            <div>
              <Label htmlFor="title" className="text-[#1B1B2F]">Service Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => {
                  setFormData({ ...formData, title: e.target.value });
                  if (errors.title) setErrors({ ...errors, title: '' });
                }}
                placeholder="e.g., Garden Venue Package"
                className={inputClassName('title')}
              />
              {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
            </div>

            {/* Category */}
            <div>
              <Label htmlFor="category" className="text-[#1B1B2F]">Category</Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => {
                  setFormData({ ...formData, category: e.target.value });
                  if (errors.category) setErrors({ ...errors, category: '' });
                }}
                className={cn(
                  "w-full h-10 px-4 rounded-xl border bg-white text-sm transition-all duration-200",
                  errors.category 
                    ? "border-red-300 focus:border-red-500" 
                    : "border-[#E7E7EF] focus:border-[#6E56F8] focus:outline-none focus:ring-2 focus:ring-[#6E56F8]/20"
                )}
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-[#1B1B2F]">Description</Label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  if (errors.description) setErrors({ ...errors, description: '' });
                }}
                placeholder="Describe your service..."
                rows={5}
                className={cn(
                  "w-full px-4 py-3 rounded-xl border bg-white text-sm resize-none transition-all duration-200",
                  errors.description
                    ? "border-red-300 focus:border-red-500"
                    : "border-[#E7E7EF] focus:border-[#6E56F8] focus:outline-none focus:ring-2 focus:ring-[#6E56F8]/20"
                )}
              />
              {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
            </div>

            {/* Price & Location */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="price" className="text-[#1B1B2F]">Price ($)</Label>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => {
                    setFormData({ ...formData, price: e.target.value });
                    if (errors.price) setErrors({ ...errors, price: '' });
                  }}
                  placeholder="0.00"
                  className={inputClassName('price')}
                />
                {errors.price && <p className="text-xs text-red-500 mt-1">{errors.price}</p>}
              </div>
              <div>
                <Label htmlFor="location" className="text-[#1B1B2F]">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => {
                    setFormData({ ...formData, location: e.target.value });
                    if (errors.location) setErrors({ ...errors, location: '' });
                  }}
                  placeholder="e.g., Downtown"
                  className={inputClassName('location')}
                />
                {errors.location && <p className="text-xs text-red-500 mt-1">{errors.location}</p>}
              </div>
            </div>
          </div>

          {/* Right Column - Images */}
          <div>
            <Label className="text-[#1B1B2F]">Images</Label>
            <div className="mt-2">
              {/* Upload Zone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-200",
                  errors.images 
                    ? "border-red-300 bg-red-50" 
                    : "border-[#E7E7EF] hover:border-[#6E56F8] hover:bg-[#F3F0FF]/50"
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <div className="w-14 h-14 rounded-xl bg-[#F3F0FF] flex items-center justify-center mx-auto mb-3">
                  <Upload className="w-6 h-6 text-[#6E56F8]" />
                </div>
                <p className="text-sm font-medium text-[#1B1B2F]">Click to upload images</p>
                <p className="text-xs text-[#6B6B82] mt-1">PNG, JPG up to 5MB (max 5)</p>
              </div>
              {errors.images && <p className="text-xs text-red-500 mt-1">{errors.images}</p>}

              {/* Image Preview */}
              {images.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative aspect-square rounded-xl overflow-hidden group"
                    >
                      <img
                        src={image}
                        alt={`Preview ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Preview Card */}
              {formData.title && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 rounded-xl bg-[#F8F8FC]"
                >
                  <p className="text-xs font-medium text-[#6B6B82] mb-2">Preview</p>
                  <div className="bg-white rounded-xl p-3 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-[#F3F0FF] flex items-center justify-center">
                        {images[0] ? (
                          <img src={images[0]} alt="" className="w-full h-full object-cover rounded-lg" />
                        ) : (
                          <ImageIcon className="w-5 h-5 text-[#6E56F8]" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-[#1B1B2F] truncate">{formData.title}</p>
                        <p className="text-xs text-[#6B6B82]">
                          {formData.category || 'No category'} • ${formData.price || '0'}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="mt-8 flex items-center justify-end gap-3">
          <Link to="/services">
            <Button type="button" variant="outline" className="rounded-xl">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-[#6E56F8] hover:bg-[#5a45e0] text-white rounded-xl min-w-[140px]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <Check className="w-4 h-4 mr-2" />
                Publish Service
              </>
            )}
          </Button>
        </div>
      </motion.form>
    </div>
  );
}
