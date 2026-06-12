import { useState, useMemo } from "react";
import { Search, BookOpen, Clock, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { ARTICLES, Article } from "@/data/articles";
import { motion } from "framer-motion";

export default function Resources() {
  const [search, setSearch] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles = useMemo(() => {
    if (!search) return ARTICLES;
    const q = search.toLowerCase();
    return ARTICLES.filter(a => a.title.toLowerCase().includes(q) || a.category.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <BookOpen className="w-6 h-6 text-primary" />
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Resources & Knowledge Hub</h1>
        <p className="text-muted-foreground text-lg">Guides, tips, and articles to help you navigate the scholarship application process successfully.</p>
      </div>

      <div className="max-w-xl mx-auto mb-12 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input 
          placeholder="Search articles by title or category..." 
          className="pl-12 h-14 text-base rounded-full bg-card shadow-sm border-border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article, i) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <Dialog>
              <DialogTrigger asChild>
                <Card className="h-full flex flex-col cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-4">
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-transparent">
                        <Tag className="w-3 h-3 mr-1" /> {article.category}
                      </Badge>
                      <span className="flex items-center text-xs text-muted-foreground font-medium">
                        <Clock className="w-3 h-3 mr-1" /> {article.readTime}
                      </span>
                    </div>
                    <CardTitle className="text-xl leading-tight hover:text-primary transition-colors">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <CardDescription className="text-base line-clamp-3">
                      {article.description}
                    </CardDescription>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <span className="text-sm font-semibold text-primary flex items-center group">
                      Read Article 
                      <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </CardFooter>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader className="mb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-transparent">
                      {article.category}
                    </Badge>
                    <span className="flex items-center text-sm text-muted-foreground font-medium">
                      <Clock className="w-4 h-4 mr-1" /> {article.readTime}
                    </span>
                  </div>
                  <DialogTitle className="text-2xl md:text-3xl leading-tight">{article.title}</DialogTitle>
                  <DialogDescription className="text-base pt-2">
                    {article.description}
                  </DialogDescription>
                </DialogHeader>
                <div className="prose prose-blue dark:prose-invert max-w-none pb-4 whitespace-pre-wrap leading-relaxed text-foreground/90">
                  {/* Process markdown-like basic formatting for the demo content */}
                  {article.content.split('\n\n').map((paragraph, idx) => {
                    if (paragraph.startsWith('**')) {
                      const text = paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                      return <p key={idx} dangerouslySetInnerHTML={{ __html: text }} />;
                    }
                    if (paragraph.match(/^\d\./)) {
                       const lines = paragraph.split('\n');
                       return (
                         <ul className="list-disc pl-5 my-4" key={idx}>
                           {lines.map((l, li) => {
                             const text = l.replace(/^\d\.\s/, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                             return <li key={li} dangerouslySetInnerHTML={{ __html: text }} className="mb-2" />
                           })}
                         </ul>
                       )
                    }
                    return <p key={idx} className="mb-4">{paragraph}</p>;
                  })}
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>
        ))}

        {filteredArticles.length === 0 && (
          <div className="col-span-full text-center py-20 text-muted-foreground">
            No articles found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
