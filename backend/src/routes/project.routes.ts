import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.get('/', ProjectController.getProjects);
router.get('/featured', ProjectController.getFeatured);
router.get('/trending', ProjectController.getTrending);
router.get('/search-suggestions', ProjectController.searchSuggestions);
router.get('/my/listings', authenticate, ProjectController.getMyListings);
router.get('/:slug', ProjectController.getProjectBySlug);
router.post('/', authenticate, ProjectController.createProject);
router.put('/:id', authenticate, ProjectController.updateProject);
router.delete('/:id', authenticate, ProjectController.deleteProject);
router.post('/:id/reviews', authenticate, ProjectController.addReview);

export default router;

