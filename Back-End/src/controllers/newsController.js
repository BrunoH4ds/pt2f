const {
  createNews,
  getAllNews,
  getNewsById,
  updateNews,
  deleteNews,
} = require('../models/newsModel');

// Criar notícia
const createNewsController = async (req, res) => {
  try {
    const { title, content, author, image, category } = req.body;

    const news = await createNews(
      title,
      content,
      author,
      image,
      category
    );

    res.status(201).json(news);
  } catch (error) {
    console.error('Error creating news:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Buscar todas
const getNewsController = async (req, res) => {
  try {
    const news = await getAllNews();
    res.json(news);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Buscar uma
const getNewsByIdController = async (req, res) => {
  try {
    const news = await getNewsById(req.params.id);
    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }
    res.json(news);
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Atualizar
const updateNewsController = async (req, res) => {
  try {
    const updates = {};

    if (req.body.title) updates.title = req.body.title;
    if (req.body.content) updates.content = req.body.content;
    if (req.body.author) updates.author = req.body.author;
    if (req.body.image) updates.image = req.body.image;
    if (req.body.category) updates.category = req.body.category;

    const updatedNews = await updateNews(req.params.id, updates);

    if (!updatedNews) {
      return res.status(404).json({ message: 'News not found or no updates provided' });
    }

    res.json(updatedNews);
  } catch (error) {
    console.error('Error updating news:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Deletar
const deleteNewsController = async (req, res) => {
  try {
    const deleted = await deleteNews(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'News not found' });
    }
    res.json({ message: 'News deleted', id: deleted._id });
  } catch (error) {
    console.error('Error deleting news:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  createNewsController,
  getNewsController,
  getNewsByIdController,
  updateNewsController,
  deleteNewsController,
};
